#!/usr/bin/env python3
"""Apply the shared 5.0 layer to existing exports without rebuilding Bird UI.

The original PowerShell generator is absent from this checkout. This updater
preserves each export's palette, legacy rules, layout, and UserCSS options.
"""
import argparse
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
START = "/* BEGIN MASTODON 5 COMPATIBILITY */"
END = "/* END MASTODON 5 COMPATIBILITY */"
VERSION = "2.2.0"
SITE_PATTERN = (r"^https?://[^/]+/(web|deck|home|public|explore|notifications|"
                r"bookmarks|favourites|follow_requests|lists|conversations|tags|"
                r"search|compose|directory|about|privacy-policy|terms-of-service|"
                r"keyboard-shortcuts|followed_tags|blocks|domain_blocks|mutes|"
                r"overview|links|accounts|statuses|timelines|users|start|@[^/?#]+|"
                r"auth/sign_in)([/?#].*)?$")


def render(path, source):
    text = path.read_text(encoding="utf-8-sig")
    text = re.sub(r"@css \{\n" + re.escape(START) + r".*?" + re.escape(END) + r"\n\}\n?", "", text, flags=re.S)
    text = re.sub(re.escape(START) + r".*?" + re.escape(END) + r"\n?", "", text, flags=re.S)
    usercss = path.name.endswith(".user.css")
    cascadea = usercss and path.parent.name == "cascadea"
    if usercss:
        text = re.sub(r"(?m)^@version\s+\S+", "@version        " + VERSION, text)
        text = re.sub(r'(?m)^@-moz-document regexp\("[^"\n]+"\)',
                      '@-moz-document regexp("' + SITE_PATTERN + '")', text)
        # Add the requested eighth control without renaming existing settings.
        if "@var range composeHeight " not in text:
            text = re.sub(r'(?m)^(@var range composeWidth [^\n]+)$',
                          r'\1\n@var range composeHeight "Composer minimum height (advanced)" [270, 270, 1000, 10, "px"]', text)
        if "  --catppuccin-compose-height:" not in text:
            value = "composeHeight" if cascadea else "/*[[composeHeight]]*/"
            text = re.sub(r'(?m)^(  --catppuccin-compose-width: [^\n]+)$',
                          r'\1\n  --catppuccin-compose-height: ' + value + ';', text)
    if cascadea:
        # These declarations live in the existing evaluated Stylus :root block.
        if "--catppuccin-color-scheme:" not in text:
            text = text.replace("  --cpBase: cpBase;", "  --cpBase: cpBase;\n"
                                "  --catppuccin-color-scheme: flavor == 3 ? light : dark;\n"
                                "  --catppuccin-composer-start: composerSide == 0 ? 16px : auto;\n"
                                "  --catppuccin-composer-end: composerSide == 0 ? auto : 16px;")
        if "  --catppuccin-secondary-strength:" not in text:
            text = text.replace("  --cpBase: cpBase;", "  --cpBase: cpBase;\n"
                                "  --catppuccin-secondary-strength: flavor == 3 ? 90% : 80%;\n"
                                "  --catppuccin-tertiary-strength: flavor == 3 ? 85% : 70%;")
    elif usercss:
        # USO selects inject declarations; retain the existing option names.
        text = re.sub(r"(--cpBase: (#[0-9a-fA-F]{6});)(?! --catppuccin-color-scheme:)",
                      lambda m: m[1] + " --catppuccin-color-scheme: " +
                      ("light" if m[2].lower() == "#eff1f5" else "dark") + ";", text)
        text = re.sub(r"(--catppuccin-color-scheme: (light|dark);)(?! --catppuccin-secondary-strength:)",
                      lambda m: m[1] + " --catppuccin-secondary-strength: " +
                      ("90%" if m[2] == "light" else "80%") + "; --catppuccin-tertiary-strength: " +
                      ("85%" if m[2] == "light" else "70%") + ";", text)
        text = re.sub(r'("left:Left\*": ")[^"\n]+',
                      r'\1--composer-order: 0; --composer-border-right: 1px solid var(--color-border); --composer-border-left: 0; --catppuccin-composer-start: 16px; --catppuccin-composer-end: auto;', text)
        text = re.sub(r'("right:Right": ")[^"\n]+',
                      r'\1--composer-order: 999999; --composer-border-left: 1px solid var(--color-border); --composer-border-right: 0; --catppuccin-composer-start: auto; --catppuccin-composer-end: 16px;', text)
        # The tokens must be inherited by the floating composer, not set on a drawer.
        text = text.replace("  /*[[themeTokens]]*/", "  /*[[themeTokens]]*/\n  /*[[composerSideTokens]]*/") if "  /*[[themeTokens]]*/\n  /*[[composerSideTokens]]*/" not in text else text
        drawer = ".layout-multiple-columns .drawer {\n  /*[[composerSideTokens]]*/"
        if drawer + "\n  order:" not in text:
            text = text.replace(drawer, drawer + "\n  order: var(--composer-order);\n"
                                "  border-left: var(--composer-border-left);\n"
                                "  border-right: var(--composer-border-right);")
    else:
        scheme = "light" if "latte" in path.parts else "dark"
        source = (":root {\n  --catppuccin-color-scheme: " + scheme + ";\n"
                  "  --catppuccin-secondary-strength: " + ("90%" if scheme == "light" else "80%") + ";\n"
                  "  --catppuccin-tertiary-strength: " + ("85%" if scheme == "light" else "70%") + ";\n"
                  "  --catppuccin-composer-start: 16px;\n"
                  "  --catppuccin-composer-end: auto;\n}\n\n" + source)
    block = START + "\n/* Theme version: " + VERSION + " */\n" + source.rstrip() + "\n" + END + "\n"
    if cascadea:
        # Cascadea's old Stylus parser needs modern selectors passed through raw.
        position = text.rfind("\n}")
        text = text[:position].rstrip() + "\n\n@css {\n" + block + "}\n" + text[position:]
    elif usercss:
        position = text.rfind("\n}")
        text = text[:position].rstrip() + "\n\n" + block + text[position:]
    else:
        text = text.rstrip() + "\n\n" + block
    return text


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Fail if generated exports need updating")
    args = parser.parse_args()
    source = (ROOT / "src/mastodon-5.css").read_text()
    paths = sorted([*ROOT.glob("*.css"), *ROOT.glob("themes/*/*/*.css"), *ROOT.glob("cascadea/*.css")])
    changed = []
    for path in paths:
        expected = render(path, source)
        if path.read_text(encoding="utf-8") != expected:
            changed.append(path.relative_to(ROOT))
            if not args.check:
                path.write_text(expected, encoding="utf-8")
    if args.check and changed:
        for path in changed:
            print("Out of date:", path)
        raise SystemExit(1)
    print(f"{'Checked' if args.check else 'Updated'} {len(paths)} CSS exports ({len(changed)} changed).")


if __name__ == "__main__":
    main()
