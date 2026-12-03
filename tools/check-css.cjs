const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const postcss = require('postcss');
const meta = require('usercss-meta');
const stylus = require('stylus');

const root = path.resolve(__dirname, '..');
function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (['node_modules', '.git', 'output', '.playwright-cli'].includes(entry.name)) return [];
    const name = path.join(dir, entry.name);
    return entry.isDirectory() ? files(name) : name.endsWith('.css') ? [name] : [];
  });
}
function compileUsercss(file, choices = {}) {
  let css = fs.readFileSync(file, 'utf8');
  const { metadata, errors } = meta.parse(css);
  assert.equal(errors.length, 0, `${file}: invalid UserCSS metadata`);
  assert.equal(Object.keys(metadata.vars).length, 8);
  assert.equal(metadata.vars.composeHeight.default, 270);
  assert.equal(metadata.vars.composeHeight.units, 'px');
  css = css.slice(css.indexOf('==/UserStyle== */') + '==/UserStyle== */'.length);
  if (metadata.preprocessor === 'uso') {
    css = css.replace(/\/\*\[\[(\w+)\]\]\*\//g, (_, name) => {
      const variable = metadata.vars[name];
      assert.ok(variable, `Unknown variable ${name}`);
      const selected = choices[name] ?? variable.default;
      return variable.type === 'select'
        ? variable.options.find(option => option.name === selected).value
        : selected + (variable.units || '');
    });
  } else {
    const values = Object.values(metadata.vars).map(variable => {
      const selected = choices[variable.name] ?? variable.default;
      return `${variable.name} = ${selected}${variable.type === 'range' ? variable.units || '' : ''}`;
    }).join('\n');
    css = stylus(values + '\n' + css).render();
  }
  postcss.parse(css, { from: file });
  return css;
}

if (require.main === module) {
  let fixed = 0, compiled = 0;
  for (const file of files(root)) {
    if (file.includes(`${path.sep}src${path.sep}`)) continue;
    const css = fs.readFileSync(file, 'utf8');
    assert.equal((css.match(/BEGIN MASTODON 5 COMPATIBILITY/g) || []).length, 1, file);
    assert.ok(!css.startsWith('\uFEFF'), `${file}: unexpected BOM`);
    if (!file.endsWith('.user.css')) {
      postcss.parse(css, { from: file });
      assert.ok(!css.includes('@-moz-document') && !css.includes('/*[['), file);
      fixed++;
    } else {
      const cascadea = file.includes(`${path.sep}cascadea${path.sep}`);
      for (const flavor of cascadea ? ['0', '1', '2', '3'] : ['mocha', 'macchiato', 'frappe', 'latte']) {
        for (const side of cascadea ? ['0', '1'] : ['left', 'right']) {
          const composeHeight = side === 'left' || side === '0' ? 270 : 1000;
          const output = compileUsercss(file, cascadea ? { flavor, composerSide: side, composeHeight } : { themeTokens: flavor, composerSideTokens: side, composeHeight });
          const parsed = postcss.parse(output);
          let scopeCount = 0;
          parsed.walkAtRules('-moz-document', scope => {
            scopeCount++;
            const pattern = new RegExp(JSON.parse(scope.params.slice('regexp('.length, -1)));
            for (const route of ['/home', '/home?foo=bar', '/deck', '/deck/explore', '/compose', '/search?q=cat', '/directory', '/about', '/@kyle/123', '/followed_tags', '/blocks/domains', '/lists/123']) {
              assert.ok(pattern.test('https://example.social' + route), `${file}: route ${route} is not scoped`);
            }
            assert.ok(!pattern.test('https://example.social/settings/profile'), `${file}: settings unintentionally scoped`);
            let bridge = false;
            scope.walkComments(c => { if (c.text === 'BEGIN MASTODON 5 COMPATIBILITY') bridge = true; });
            assert.ok(bridge, `${file}: compatibility layer escaped site scope`);
          });
          assert.equal(scopeCount, 1, file);
          assert.ok(output.includes('--catppuccin-color-scheme: ' + (flavor === 'latte' || flavor === '3' ? 'light' : 'dark')), file);
          assert.ok(output.includes('--catppuccin-composer-start: ' + (side === 'left' || side === '0' ? '16px' : 'auto')), file);
          assert.ok(output.includes('--catppuccin-compose-height: ' + composeHeight + 'px'), `${file}: composer height not compiled`);
          compiled++;
        }
      }
    }
  }
  assert.equal(fixed, 248);
  console.log(`Parsed ${fixed} fixed exports; compiled ${compiled} UserCSS flavor/side combinations with scoped 5.0 rules.`);
}
module.exports = { compileUsercss };
