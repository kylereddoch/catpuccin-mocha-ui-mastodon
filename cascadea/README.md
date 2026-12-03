# Cascadea builds

For the same configurable controls as Stylus, import one of these UserCSS files
with Cascadea's toolbar **Import** button and its raw GitHub URL:

- `catppuccin-complete-ui-cascadea.user.css`: standard Mastodon
- `catppuccin-complete-ui-glitch-cascadea.user.css`: GlitchSoc

Do not use **Import From File**. Cascadea stores local files as “Custom Style”
entries and leaves their Variables panel empty. URL import recognizes the
UserCSS metadata and exposes all eight controls, including advanced-view composer minimum height.

- Standard Mastodon: `https://raw.githubusercontent.com/kylereddoch/catpuccin-mocha-ui-mastodon/main/cascadea/catppuccin-complete-ui-cascadea.user.css`
- GlitchSoc: `https://raw.githubusercontent.com/kylereddoch/catpuccin-mocha-ui-mastodon/main/cascadea/catppuccin-complete-ui-glitch-cascadea.user.css`

The configurable files retain `@-moz-document` so Cascadea can extract the
Mastodon site rule. Their short scalar selections are compiled through
Cascadea's bundled Stylus engine into concrete Catppuccin palette and layout
values. Open Properties, select the options, and click **Save** to compile them.

The four ordinary `.css` files are fixed Mocha fallbacks. They contain no
UserCSS variables:

- `mastodon-multi-column.css`: standard Mastodon advanced web interface
- `mastodon-single-column.css`: standard Mastodon regular interface
- `glitch-multi-column.css`: GlitchSoc advanced web interface
- `glitch-single-column.css`: GlitchSoc regular interface

All 240 fixed flavor and accent combinations under `../themes/` are also plain,
wrapper-free CSS.

## Cascadea 2.1.3 compatibility warning

Cascadea 2.1.3 is a legacy Safari App Extension. On current Safari, testing
confirmed that Cascadea can list a correctly scoped style under **Active Styles
on Page** while injecting no CSS at all. The same failure occurred with a
variable-free red `!important` control style, and Safari's computed styles did
not change. If a fixed plain-CSS export also has no effect, the Cascadea
extension is the failing component; changing UserCSS metadata or preprocessors
cannot repair its Safari injection path.
