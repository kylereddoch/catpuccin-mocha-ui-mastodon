## Catppuccin Complete UI for Mastodon

[![Supported Mastodon version](https://img.shields.io/badge/mastodon-v5.0.0-595aff)](https://github.com/mastodon/mastodon/releases/tag/v5.0.0)
<a href="https://github.com/sponsors/kylereddoch"><img src="https://img.shields.io/badge/GitHub%20Sponsors-30363D?style=for-the-badge&logo=GitHub-Sponsors&logoColor=white" alt="GitHub Sponsors" height="20px"></a>
<a href="https://ko-fi.com/kylereddoch"><img src="https://img.shields.io/badge/Ko--fi-F16061?style=for-the-badge&logo=ko-fi&logoColor=white" alt="Ko-fi" height="20px"></a>
<a href="https://buymeacoffee.com/kylereddoch"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=000000" alt="Buy me a coffee" height="20px"></a>

![Mastodon 5 advanced web view with Catppuccin Mocha and Teal, showing Home, This Server, Notifications, and a hashtag column](images/mastodon-2.2.0-advanced.jpg)

Catppuccin Complete UI for Mastodon is my Catppuccin-flavored Mastodon theme project, inspired by Bird UI and built around the way I actually like Mastodon to feel day to day.

It started as a personal Mocha-style advanced-web setup, then grew into a more complete package with:

- Catppuccin `Mocha`, `Macchiato`, `Frappe`, and `Latte`
- full Catppuccin accent color selection
- a configurable UserCSS install for Stylus and compatible style managers
- Safari-native fixed CSS builds for Cascadea across all 240 flavor, accent, and layout combinations
- fixed CSS downloads for people who do not want runtime options
- support for both regular Mastodon and the advanced web interface
- separate GlitchSoc-specific theme files for Glitch-flavored Mastodon instances
- configurable advanced-web column widths, desktop composer placement, and composer minimum height

## Mastodon 5 Update (2.2.0)

The `2.2.0` update brings this theme to Mastodon 5.0's redesigned web interface,
with support for **standard Mastodon and glitch-soc in both regular and advanced
web view**. The complete changes are in the
[2.2.0 changelog](CHANGELOG.md#220-2026-12-03).

- **New interface colors:** navigation, posts, quotes, content warnings, menus,
  and the composer use your selected Catppuccin flavor and accent. Native
  high-contrast preferences are retained, Latte labels have stronger contrast,
  and media overlays keep readable white text.
- **Advanced web layout:** timeline column widths work with the new columns,
  horizontal scrolling remains available, and both collapsed and expanded
  navigation keep their spacing.
- **Desktop composer:** left/right placement and panel width work with the new
  floating composer. The minimized composer follows the same side preference.
  The new **Composer minimum height (advanced)** control sets a `270–1000px`
  minimum, capped to the available window, with scrolling content and
  visible footer controls.
- **Header and media spacing:** long hashtag headings have proper side padding,
  truncate cleanly, and leave room for menu buttons. Images, video, and audio no
  longer receive a second avatar-sized indent inside new posts.
- **Messages fixes:** Reply and More icons are visible again, and conversation
  rows use a flat Catppuccin background instead of the repeating decoration.
- **Consistent downloads:** all 253 exports share the Mastodon 5 compatibility
  layer, including Stylus UserCSS, Cascadea builds, and fixed CSS variants. The
  existing palettes, accents, and legacy Mastodon 4.x rules are retained.

Mastodon 5 opens its composer on demand. Desktop sizing options apply to that
opened panel; mobile and short-window fullscreen composers retain native sizing.
The former permanently visible advanced-view composer drawer is no longer part
of Mastodon 5.

Verification includes 48 source-derived configurations in Chromium and the same
48 in WebKit, plus live regular-view checks on mastodon.social and advanced-view
checks in Vivaldi on infosec.exchange. See [verification and browser checks](#verification-and-browser-checks)
for coverage and limitations, including the existing Cascadea injection issue.

## Table of Contents

- [Catppuccin Complete UI for Mastodon](#catppuccin-complete-ui-for-mastodon)
- [Mastodon 5 Update (2.2.0)](#mastodon-5-update-220)
- [Table of Contents](#table-of-contents)
- [Why This Theme Exists](#why-this-theme-exists)
- [Highlights](#highlights)
- [Files and Downloads](#files-and-downloads)
- [Installation](#installation)
  - [Recommended: UserCSS](#recommended-usercss)
  - [Updating an Existing Install](#updating-an-existing-install)
  - [Safari: Cascadea](#safari-cascadea)
  - [Plain CSS: Default Exports](#plain-css-default-exports)
  - [Plain CSS: Fixed Flavor + Accent Files](#plain-css-fixed-flavor--accent-files)
  - [Instance Admin Install](#instance-admin-install)
- [Theme Options](#theme-options)
- [Compatibility](#compatibility)
- [Development](#development)
  - [Verification and Browser Checks](#verification-and-browser-checks)
- [Support](#support)
- [Credits](#credits)

## Why This Theme Exists

Bird UI already proved that Mastodon could feel more intentional, comfortable, and desktop-friendly. What I wanted on top of that was something more specifically tuned to my own use:

- Catppuccin colors across light and dark flavors
- broader accent control
- stronger coverage in the advanced web interface
- configurable composer width, advanced-view minimum height, and left/right desktop placement
- separate GlitchSoc-targeted builds for instances using the Glitch flavor
- ready-to-use files for people who want either UserCSS options or plain CSS

This project is the result of that.

## Highlights

- One configurable UserCSS file for people using Stylus or similar extensions
- All fixed theme exports are plain Safari-compatible CSS for Cascadea
- A separate configurable UserCSS file for GlitchSoc-based instances
- Separate fixed CSS files for advanced web and regular view
- Separate fixed CSS files for GlitchSoc advanced web and regular view
- Organized fixed exports for every Catppuccin flavor and accent combination
- Improved accent coverage across more of the interface
- Theme-aware color handling for both dark and light Catppuccin flavors
- Advanced web is the most customized layout, but regular Mastodon is included too
- Mastodon 5.0's new navigation, composer, status components, and semantic colors are covered in both layouts and both frontend flavors

## Files and Downloads

| File or folder | Best for | Notes |
| --- | --- | --- |
| `catppuccin-complete-ui.user.css` | Stylus and other UserCSS managers | Recommended install. Covers both layouts and includes theme options. |
| `catppuccin-complete-ui-glitch.user.css` | UserCSS managers on GlitchSoc instances | Recommended install for GlitchSoc-flavored Mastodon. Includes the same theme options with Glitch-specific layout fixes. |
| `cascadea/` | Safari with Cascadea | Configurable URL-import UserCSS builds plus fixed Mocha fallbacks. See the Cascadea compatibility warning below. |
| `layout-multiple-columns.css` | Advanced web / multi-column view | Default fixed Mocha export. |
| `layout-single-column.css` | Regular Mastodon view | Default fixed Mocha export. |
| `layout-multiple-columns-glitch.css` | GlitchSoc advanced web / multi-column view | Default fixed Mocha export for GlitchSoc. |
| `layout-single-column-glitch.css` | GlitchSoc regular view | Default fixed Mocha export for GlitchSoc. |
| `themes/multi-column/<flavor>/<accent>.css` | Advanced web users who want a fixed variant | Plain CSS, no runtime options. |
| `themes/single-column/<flavor>/<accent>.css` | Regular-view users who want a fixed variant | Plain CSS, no runtime options. |
| `themes/glitch-multi-column/<flavor>/<accent>.css` | GlitchSoc advanced web users who want a fixed variant | Plain CSS, no runtime options. |
| `themes/glitch-single-column/<flavor>/<accent>.css` | GlitchSoc regular-view users who want a fixed variant | Plain CSS, no runtime options. |

The `themes/` folder currently contains `240` fixed exports:

- `4` flavors
- `15` accent choices
- `4` layout targets

## Installation

### Recommended: UserCSS

1. Install [Stylus](https://add0n.com/stylus.html) or another UserCSS-compatible extension.
2. Use `catppuccin-complete-ui.user.css` for standard Mastodon, or `catppuccin-complete-ui-glitch.user.css` if your instance uses GlitchSoc.
3. Set the style to your Mastodon instance URL if your extension asks for site matching.
4. Save it, then use your style manager's configuration panel to choose your flavor, accent, layout options, widths, and advanced-view composer minimum height.

### Updating an Existing Install

Update your existing style using the matching UserCSS file for your frontend.
The original seven setting names are retained; the new eighth setting,
**Composer minimum height (advanced)**, starts at `270px`. Reload Mastodon after
updating, then open the style's configuration panel to adjust it. Try `540px`
for a taller writing area.

For a fixed CSS install, replace the installed CSS with the updated file for the
same flavor, accent, and layout. Fixed exports use the native `270px` composer
minimum and do not expose configuration controls.

### Safari: Cascadea

Use the dedicated Cascadea UserCSS build. It is BOM-free, retains its site wrapper so Cascadea can create a scoped section, and uses scalar controls compiled by Cascadea's bundled Stylus engine. Importing by URL should populate the same eight controls as Stylus.

1. Install Cascadea and enable its extension in Safari.
2. In Cascadea, use the toolbar's **Import** button and enter one of these URLs. Do not use **Import From File**; file imports are stored as “Custom Style” and do not expose UserCSS variables.
   - Standard Mastodon: `https://raw.githubusercontent.com/kylereddoch/catpuccin-mocha-ui-mastodon/main/cascadea/catppuccin-complete-ui-cascadea.user.css`
   - GlitchSoc: `https://raw.githubusercontent.com/kylereddoch/catpuccin-mocha-ui-mastodon/main/cascadea/catppuccin-complete-ui-glitch-cascadea.user.css`
3. Open the imported style's Properties window, choose the flavor, accent, composer side, surface, glow, widths, and composer minimum height, then click **Save** so Cascadea compiles the selected values.
4. Confirm that Cascadea's Safari popover lists the style under **Active Styles on Page**, then reload Mastodon.

Cascadea `2.1.3` is a legacy Safari App Extension. In testing on current Safari, it reported both configurable and variable-free control styles as active but injected no CSS; Safari's computed styles remained unchanged. If the style appears under **Active Styles on Page** but a fixed export also has no effect, the failure is in Cascadea's Safari injection rather than this theme. All 240 fixed exports are wrapper-free plain CSS, but they still require a functioning style injector.

### Plain CSS: Default Exports

Use this if you just want the default Mocha setup without UserCSS options.

1. Create a new style in Stylus or your preferred custom CSS tool.
2. Paste `layout-multiple-columns.css` for standard advanced web view, or `layout-multiple-columns-glitch.css` for GlitchSoc advanced web.
3. Paste `layout-single-column.css` for standard regular view, or `layout-single-column-glitch.css` for GlitchSoc regular view, if you want both layouts covered.
4. Save the style for your Mastodon instance.

### Plain CSS: Fixed Flavor + Accent Files

Use this if you want a specific Catppuccin flavor and accent, but do not want a configurable UserCSS install.

1. Open the `themes/` folder in this repo.
2. Choose the layout target you want: `multi-column`, `single-column`, `glitch-multi-column`, or `glitch-single-column`.
3. Choose your flavor folder: `mocha`, `macchiato`, `frappe`, or `latte`.
4. Pick the accent file you want, such as `default.css`, `blue.css`, `rosewater.css`, or `teal.css`.
5. Paste that file into a new style for your Mastodon instance.

### Instance Admin Install

If you are applying this at the server level for your instance instead of as a personal userstyle:

1. Open your Mastodon admin appearance settings.
2. Paste the CSS you want into the instance Custom CSS area.
3. Use the fixed CSS exports rather than the configurable UserCSS file.

## Theme Options

Stylus and Cascadea UserCSS builds expose the same eight controls:

| Control | Values and default | Behavior on Mastodon 5 |
| --- | --- | --- |
| Catppuccin flavor | `Mocha` (default), `Macchiato`, `Frappe`, `Latte` | Sets the interface palette and browser color scheme. |
| Accent color | Flavor default or any Catppuccin accent | Colors links, buttons, and other highlighted controls. |
| Composer side | `Left` (default), `Right` | Places the opened desktop composer and its minimized bar. |
| Surface treatment | `Soft` (default), `Flat`, `Glass` | Adjusts the theme's surface treatment. |
| Active header glow | `On` (default), `Off` | Controls the active/scrolled header treatment. |
| Composer panel width | `320–460px`; default `380px` | Sizes the opened desktop composer, within the window width. |
| Composer minimum height (advanced) | `270–1000px`; default `270px` | Reserves writing room in the advanced-view desktop composer, within the window height. |
| Timeline column width | `300–420px`; default `350px` | Sizes timeline columns in advanced web view. |

On Mastodon 5.0, composer side and width configure the opened desktop composer;
the side setting also applies when it is minimized. The native fullscreen
composer is retained on mobile and short viewports. Mastodon 5.0 removed the
permanent advanced-view composer drawer; a userstyle cannot recreate that
application behavior. Timeline column width applies to the advanced web view.
Composer minimum height defaults to Mastodon 5's native `270px`. Increase it for
more writing room; it is capped to the available window height, and long content
scrolls inside the panel with the footer controls remaining visible. This setting
applies to the opened desktop composer in advanced view; regular view, mobile
fullscreen composers, and the minimized bar retain their native heights.

## Compatibility

- Updated against the released Mastodon `5.0.0` source and current glitch-soc's 5.0-style frontend. Both regular and advanced web views are included.
- The new semantic color tokens follow the selected Catppuccin flavor and accent, including when Mastodon's native light/dark or theme-color setting differs. Native high-contrast preferences are retained.
- Dedicated Cascadea UserCSS files have BOM-free metadata, retain scoped site rules, compile all eight controls with Cascadea's bundled Stylus engine, and must be imported by URL.
- Cascadea `2.1.3` may list styles as active without injecting them on current Safari; the wrapper-free fixed exports cannot work around a broken extension injection path.
- Separate GlitchSoc-specific files retain the existing 4.x adjustments and include the new 5.0 compatibility layer.
- The advanced web interface is the most customized layout in this project.
- Mastodon 5 headers keep long hashtag titles clear of their menu controls; media alignment and native Messages action icons are corrected in both layouts.
- Regular Mastodon view is included and styled with the same Catppuccin token system.
- Use the dedicated `*-glitch.css` and `*-glitch.user.css` files for the **glitch frontend flavor**. If a glitch-soc server is set to the vanilla frontend, use the standard Mastodon files.
- The Bird UI base remains pinned; the new 5.0 layer is maintained separately so existing 4.x rules and your chosen palettes are preserved.
- Heavily customized Mastodon forks or instance-specific patches may still need minor local tweaks.

## Development

```sh
npm ci
npm run build
npm run check
```

Edit `src/mastodon-5.css`, then rebuild. The Python updater synchronizes the shared
compatibility layer across all 253 CSS downloads, including UserCSS and Cascadea.
It preserves each file's existing palette, options, layout, and 4.x rules. The
original PowerShell generator mentioned in older changelog entries is absent
from this checkout; this updater does not require it or fetch a new Bird UI base.

### Verification and Browser Checks

`npm run check` verifies all 253 exports are synchronized, parses the 248 fixed
styles, and compiles 40 configurable flavor/side combinations through USO or
Stylus. The browser fixtures use these upstream source revisions:

| Frontend | Pinned revision |
| --- | --- |
| Mastodon | [`v5.0.0` — `0406ba23be3de39ca5b0383ce83916e4b8645036`](https://github.com/mastodon/mastodon/tree/0406ba23be3de39ca5b0383ce83916e4b8645036) |
| glitch-soc | [`0156ded645a605b64cc70aa2e1483129e9f398b3`](https://github.com/glitch-soc/mastodon/tree/0156ded645a605b64cc70aa2e1483129e9f398b3) |

The glitch-soc snapshot includes the 5.0 redesign but identifies itself as
`5.1.0-alpha.2`; it is a pinned development snapshot, not a separate stable 5.0
release. The live infosec.exchange check used its `5.0.0+glitch` frontend.

With checkouts at those revisions, build and serve the local previews:

```sh
npm run preview:upstream -- /path/to/mastodon /path/to/glitch-soc
python3 -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/output/playwright/review.html`. In a Playwright CLI
session open on that page, run:

```sh
playwright-cli -s=theme-review run-code --filename tools/browser-check.js
```

The 48-configuration matrix passed in both Chromium and WebKit. It covers both
frontends, all four flavors, regular and advanced layouts, both configurable
compiler paths, composer sides and sizes, header/media spacing, Messages icons,
long-post scrolling, responsive boundaries, and minimize/expand behavior.
Fixtures compile upstream CSS but use local sample markup and fallback fonts;
they are not running Mastodon servers. Live regular-view and Vivaldi advanced-view
checks supplement them. Publishing, uploads, notification actions, and other
application features were not tested end to end. Legacy 4.x rules were preserved
but not revalidated on a running 4.x server. Cascadea compilation does not resolve
the extension-injection issue described under [Safari: Cascadea](#safari-cascadea).

## Support

If you like the project and want to support future updates:

<a href="https://github.com/sponsors/kylereddoch"><img src="https://img.shields.io/badge/GitHub%20Sponsors-30363D?style=for-the-badge&logo=GitHub-Sponsors&logoColor=white" alt="GitHub Sponsors" height="24px"></a>
<a href="https://ko-fi.com/kylereddoch"><img src="https://img.shields.io/badge/Ko--fi-F16061?style=for-the-badge&logo=ko-fi&logoColor=white" alt="Ko-fi" height="24px"></a>
<a href="https://buymeacoffee.com/kylereddoch"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=000000" alt="Buy me a coffee" height="24px"></a>

## Credits

- [Bird UI](https://github.com/ronilaukkarinen/mastodon-bird-ui) by Rolle for the original visual inspiration and CSS groundwork
- [Catppuccin](https://catppuccin.com/) for the palette system
