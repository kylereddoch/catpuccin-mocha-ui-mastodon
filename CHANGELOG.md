# Changelog

### 2.2.0 2026-12-03

This update adds Mastodon 5.0 support for standard Mastodon and glitch-soc in
both regular and advanced web view. All five configurable UserCSS builds use
version `2.2.0`; all 248 fixed CSS exports identify the same theme version and include the same compatibility layer.

#### Added

- Support for Mastodon 5's redesigned navigation, columns, posts, quotes, content warnings, and floating composer in both frontend flavors.
- **Composer minimum height (advanced)** as an eighth UserCSS control in Stylus and Cascadea builds: `270–1000px` in `10px` steps, with the native `270px` default. The panel fits the available window height, gives the writing area more room, and retains content scrolling with visible footer controls.
- Dedicated Cascadea builds for standard Mastodon and glitch-soc: two configurable UserCSS files and four fixed Mocha files covering regular and advanced layouts.
- A shared Mastodon 5 compatibility source, reproducible export updater, CSS parsing and UserCSS compilation checks, and browser fixtures compiled from pinned upstream Mastodon and glitch-soc Sass.
- Upstream source revisions, browser commands, verification coverage, and known limitations in the README.

#### Updated

- Mapped Mastodon 5's semantic text, surface, accent, border, error, warning, success, and chart colors to the existing Catppuccin palettes. Nested menus and dialogs follow the selected flavor, including when Mastodon's native theme settings differ.
- Retained native high-contrast preferences, strengthened secondary and tertiary text in Latte, and adjusted warning/success text for readability. Media overlays keep white text against dark backgrounds across all flavors.
- Connected advanced-view column width to the new column components while preserving horizontal scrolling and spacing for collapsed and expanded navigation.
- Connected desktop composer width and left/right placement to the new floating composer. The minimized composer follows the selected side; mobile and short-window fullscreen composers retain native viewport and keyboard handling.
- Extended UserCSS matching to current web routes, direct composer links, directory/about screens, and URLs with query strings.
- Kept existing palettes, accents, original seven setting names, legacy 4.x rules, and fixed export paths. The new height option applies only to the opened advanced-view desktop composer.
- Made Cascadea controls scalar Stylus inputs with palette arrays and raw CSS passthrough for modern selectors. URL imports expose all eight controls; saving Properties compiles the selections.
- Rebuilt all 253 exports from the shared compatibility layer. The original PowerShell generator is absent from this checkout; the new updater preserves the existing Bird UI base.

#### Fixed

- Added header gutters so long hashtag titles no longer touch the column border, overlap menu controls, or lose their native ellipsis.
- Removed the obsolete extra avatar-sized margin from images, video, and audio inside Mastodon 5 posts. New quotes and content warnings retain native spacing without receiving duplicate legacy glitch-soc gutters.
- Restored native module-button SVG paths hidden by legacy Bird UI action-bar rules, including **Reply** and **More** in Messages.
- Replaced the repeating Messages decoration with a flat Catppuccin conversation background.
- Set the browser color scheme from the selected Catppuccin flavor so form controls match the theme.
- Removed UTF-8 BOMs from configurable UserCSS files. Configurable builds retain their scoped site wrapper for style managers; all 248 fixed files are wrapper-free plain CSS, including the 240 flavor/accent/layout variants.

#### Verification and limitations

- Generation checks passed for all 253 exports, CSS parsing passed for 248 fixed files, and 40 configurable flavor/side combinations compiled through the USO or Stylus path.
- Passed 48 source-derived configurations in Chromium and the same 48 in WebKit. Checks cover both frontends, all four flavors, regular/advanced layouts, both compiler paths and composer sides, header/media spacing, Messages icons, composer sizing and scrolling, responsive boundaries, and minimize/expand behavior.
- Checked live Mastodon 5 regular view on mastodon.social at desktop and mobile sizes. Verified the installed glitch-soc theme in Vivaldi on infosec.exchange, including the hashtag header, media alignment, Messages icons/background, and the new height control after reload.
- Publishing, uploads, notification actions, and other application features were not tested end to end. Legacy 4.x rules were preserved but not revalidated on a running 4.x server.
- Mastodon 5 opens its composer on demand and no longer includes the permanent advanced-view composer drawer; this theme styles the new panel.
- Cascadea `2.1.3` can list correctly scoped styles as active without injecting CSS on current Safari. CSS parsing and compilation pass, but this extension-injection issue remains. URL imports are required for configurable controls; local file imports remain non-configurable “Custom Style” entries.

### 2.1.2 2026-05-27

- Fixed GlitchSoc content warning label spacing so warning text no longer sits flush against the left edge.
- Added 16px inner spacing for content warning text and the right side of the content warning card while preserving the existing GlitchSoc status gutter math.
- Switched content warning label color from the static purple token to the active Catppuccin accent color.
- Rebuilt the configurable userstyles and fixed theme exports so the content warning updates are consistent across all flavors, accents, and layout targets.

### 2.1.1 2026-05-12

- Adjusted GlitchSoc spacing for `more-from-author` blocks so linked follow-up cards have proper left-side padding.
- Fixed quoted-post text spacing in GlitchSoc multi-column view so nested quote content lines up more cleanly.
- Rebuilt the dedicated GlitchSoc userstyle and fixed theme exports to keep the spacing changes consistent across all flavors and accents.

### 2.1.0 2026-05-07

- Added `catppuccin-complete-ui-glitch.user.css` as a dedicated Stylus/UserCSS install for GlitchSoc-based Mastodon instances.
- Added `layout-multiple-columns-glitch.css` and `layout-single-column-glitch.css` as default fixed Mocha exports for GlitchSoc.
- Added organized GlitchSoc fixed exports under `themes/glitch-multi-column/` and `themes/glitch-single-column/` for every Catppuccin flavor and accent combination.
- Tuned the GlitchSoc theme layer around its different layout structure, including composer placement, column sizing, status spacing, notifications, and action bars.
- Fixed the GlitchSoc userstyle width controls so composer panel width and timeline column width now work correctly.
- Fixed narrow-column timestamp clipping in GlitchSoc so `status__relative-time` stays visible at smaller timeline widths.
- Updated the README to document the GlitchSoc userstyle, fixed CSS files, organized theme folders, and compatibility notes.

### 2.0.0 2026-04-10

- Rebuilt the project around a generated theme pipeline based on a pinned Bird UI `3.0.0` snapshot aligned with Mastodon `4.5.0`.
- Renamed the project to `Catppuccin Complete UI for Mastodon`.
- Added `catppuccin-complete-ui.user.css` as the main Stylus/UserCSS install, with `catppuccin-bird-ui.user.css` kept as a compatibility alias for older installs.
- Added configurable Catppuccin flavor switching for `Mocha`, `Macchiato`, `Frappe`, and `Latte`.
- Added configurable accent color selection across the Catppuccin palette.
- Added configurable advanced-web options for composer side, composer width, timeline column width, surface treatment, and optional active-header glow.
- Added support for both the advanced web interface and the regular single-column Mastodon view from the same theme system.
- Added `layout-single-column.css` as a generated default export for the regular Mastodon layout.
- Rebuilt `layout-multiple-columns.css` as a clean generated advanced-web export instead of the older duplicated hand-edited CSS.
- Added organized fixed exports under `themes/` for every Catppuccin flavor and accent combination in both layouts.
- Added `scripts/build-theme.ps1` to make Bird UI syncs and theme rebuilds reproducible.
- Added support in the build script for pinned builds, custom Bird UI refs, and rebuilding against the latest stable Bird UI tag.
- Expanded accent color coverage across more of the UI, including headers, hashtag links, compose actions, drawer controls, and related interface elements.
- Improved readability and contrast handling across light and dark Catppuccin variants, including fixes for Latte and Frappe problem areas.
- Fixed advanced-web layout details including the larger left-side composer behavior, compose search icon placement, hover/follow button readability, and newer Mastodon notification/conversation text selectors.
- Removed the broken navigation width control from the configurable userstyle.
- Refreshed the README, install instructions, branding, and generated CSS headers to match the new project structure and naming.

### 1.0.2 2025-09-25

- Updated for Mastodon v.4.4.0, v.4.4.1, v.4.4.2, v4.5.0-alpha.1.
- Updated to match [BirdUI's 2.3.3 release](https://github.com/ronilaukkarinen/mastodon-bird-ui/releases/tag/2.3.3).
- Fixed a few margin issues around the search box in the left compose area I have had on my to-do list for awhile

### 1.0.1 2025-01-23

- Removed heard animation from BirdUI
- Restored original Mastodon heart animation
- Fixed hashtag bar hover color
- Fixed follow button background color in user account search results

### 1.0.0: 2025-01-10

-  First stable release
