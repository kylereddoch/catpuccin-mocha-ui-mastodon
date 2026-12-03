// Build local review pages from actual upstream Sass. No Mastodon server or login
// is required. Pass checkouts pinned to the revisions in README.md.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const sass = require('sass');
const postcss = require('postcss');
const modules = require('postcss-modules');
const { compileUsercss } = require('./check-css.cjs');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'output/playwright');
const flavors = ['mocha', 'macchiato', 'frappe', 'latte'];
const upstreams = process.argv.slice(2);
if (upstreams.length !== 2) {
  console.error('Usage: npm run preview:upstream -- /path/to/mastodon /path/to/glitch-soc');
  process.exit(1);
}
fs.mkdirSync(out, { recursive: true });

// Mirror Mastodon's readable CSS module naming, including comp/feat aliases.
function scopedName(name, filename) {
  let [parent, dir] = path.dirname(filename).split(path.sep).slice(-2).map(p => p.toLowerCase());
  if (['components', 'features'].includes(parent)) parent = parent.slice(0, 4);
  let prefix = `${parent}_${dir}`;
  const base = path.basename(filename, '.module.scss');
  if (!['styles', 'style'].includes(base)) prefix += `_${base}`;
  return `_${prefix}__${name}`;
}

async function main() {
  for (const [index, fork] of ['vanilla', 'glitch'].entries()) {
    const js = path.resolve(upstreams[index], 'app/javascript');
    const featureRoot = path.join(js, fork === 'glitch' ? 'flavours/glitch' : 'mastodon');
    const styles = fork === 'glitch' ? 'flavours/glitch/styles/application.scss' : 'styles/application.scss';
    const compile = filename => sass.compile(filename, {
      importers: [{ findFileUrl: url => url.startsWith('@/') ? pathToFileURL(path.join(js, url.slice(2))) : null }],
      logger: sass.Logger.silent,
    }).css;
    let css = compile(path.join(js, styles));
    const modulePaths = [
      'components/column/styles', 'components/column_header/styles',
      'components/button/styles', 'components/status/styles',
      'components/form_fields/text_input',
      'components/status/header', 'components/status/content', 'components/status/quote',
      'components/status/attachments',
      'features/direct_timeline/styles',
      'features/ui/components/columns_area/styles',
      'features/ui/components/columns_area/styles_multi_column',
      'features/navigation_panel/styles', 'features/navigation_panel/navigation_link',
      'features/navigation_panel/mobile_nav', 'features/compose/styles', 'features/compose/trigger',
    ];
    for (const relative of modulePaths) {
      const filename = path.join(featureRoot, relative + '.module.scss');
      const processed = await postcss([modules({ generateScopedName: scopedName, getJSON() {} })])
        .process(compile(filename), { from: filename });
      css += '\n' + processed.css;
    }
    fs.writeFileSync(path.join(out, `${fork}-upstream.css`), css);
    for (const [flavorIndex, flavor] of flavors.entries()) {
      for (const [sideIndex, side] of ['left', 'right'].entries()) {
        for (const mode of ['uso', 'cascadea']) {
          const filename = mode === 'uso'
            ? `catppuccin-complete-ui${fork === 'glitch' ? '-glitch' : ''}.user.css`
            : `cascadea/catppuccin-complete-ui${fork === 'glitch' ? '-glitch' : ''}-cascadea.user.css`;
          const choices = mode === 'uso'
            ? { themeTokens: flavor, composerSideTokens: side, surfaceTokens: ['soft', 'flat', 'glass'][flavorIndex % 3], glowTokens: sideIndex ? 'off' : 'on' }
            : { flavor: String(flavorIndex), composerSide: String(sideIndex), surface: String(flavorIndex % 3), glow: String(1 - sideIndex) };
          choices.composeWidth = sideIndex ? 460 : 320;
          choices.composeHeight = sideIndex ? 1000 : 540;
          choices.columnWidth = sideIndex ? 420 : 300;
          const compiled = postcss.parse(compileUsercss(path.join(root, filename), choices));
          // A style manager applies the matching section's contents to the page.
          // Chromium does not implement Firefox's document at-rule itself.
          compiled.walkAtRules('-moz-document', rule => rule.replaceWith(rule.nodes));
          fs.writeFileSync(path.join(out, `${fork}-${mode}-${flavor}-${side}.css`), compiled.toString());
        }
      }
    }
  }
  fs.copyFileSync(path.join(root, 'tools/review.html'), path.join(out, 'review.html'));
  console.log('Built source-derived vanilla/glitch review styles and 32 compiled UserCSS configurations.');
  console.log('Serve the project: python3 -m http.server 8765 --bind 127.0.0.1');
  console.log('Open http://127.0.0.1:8765/output/playwright/review.html');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
