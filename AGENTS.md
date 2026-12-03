# Theme maintenance

- Read the shared `/Users/gh0st/Developer/AGENTS.md` instructions.
- Edit the Mastodon 5 layer in `src/mastodon-5.css`; run `npm run build` to update all exports. Do not hand-edit the generated compatibility blocks.
- Install verification dependencies with `npm ci`; run `npm run check` for generation, CSS parsing, and UserCSS compilation checks.
- Build browser fixtures with `npm run preview:upstream -- /path/to/mastodon /path/to/glitch-soc`, then serve with `python3 -m http.server 8765 --bind 127.0.0.1`. See `README.md` for the verified source revisions and browser commands.
- Preserve the existing Catppuccin palettes, eight UserCSS controls (including advanced composer minimum height), legacy 4.x rules, fixed export paths, and Safari/Cascadea work. The original PowerShell generator is absent.
- Keep generated previews, upstream sources, browser logs, and dependencies out of Git. Do not publish or release without user authorization.
