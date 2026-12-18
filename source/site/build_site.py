"""Builds the GitHub Pages version of the WatchVote · Rubis Awards screens into ./out."""
import json, re, shutil
from pathlib import Path

HERE = Path(__file__).parent
PROJECT = Path("/mnt/user-data/outputs/artifacts/23bcf409-5a13-4d38-947b-acb2b88c06c7/project")
OUT = HERE / "out"

LOGOS = "ds/watchvote/assets/logos"
BLOBS = [  # order matters: the "#" forms first
    ("/_blob/f302b050594fa27a2043ed5a4882abd9#", LOGOS),
    ("/_blob/d77a55b14c6c92c92d1063c89e3d9c1c#", LOGOS),
    ("/_blob/a684e5ac032e848a846ce7e659f3840a#", LOGOS),
    ("/_blob/f302b050594fa27a2043ed5a4882abd9", LOGOS + "/horizontal-color-slogan.svg"),
    ("/_blob/4e84e0d9866c0ce0bd751b030da5e159", "assets/rubis-awards-hero-bg.jpg"),
    ("/_blob/16556250ca6bf0c5393427f10729c792", "assets/rubis-awards-logo.svg"),
    ("/_blob/c15ba444b08b4f02bda3c91e50036bde", "assets/rubis-isotype.svg"),
    ("/_blob/4724df5f10d8a9e5803dfacb59227c89", "assets/watchvote-isotype.svg"),
]

COMPONENTS = ["Main", "Phase2", "Interlude", "Winners", "VoteCard"]


def extract(name):
    src = (PROJECT / f"{name}.dc.html").read_text()
    for blob, local in BLOBS:
        src = src.replace(blob, local)
    if "/_blob/" in src:
        raise SystemExit(f"{name}: an upload is not mapped")
    body = re.search(r"<x-dc>(.*)</x-dc>", src, re.S).group(1)
    helmet = re.search(r"<helmet>\s*<style>(.*?)</style>\s*</helmet>", body, re.S)
    css = helmet.group(1).strip() if helmet else ""
    body = re.sub(r"<helmet>.*?</helmet>", "", body, flags=re.S)
    logic = re.search(r'<script type="text/x-dc" data-dc-script[^>]*>(.*?)</script>', src, re.S).group(1)
    return (f"DC.define({json.dumps(name)}, {{\n  helmet: {json.dumps(css)},\n  template: {json.dumps(body.strip(), ensure_ascii=False)},\n"
            f"  logic: (function () {{\n{logic.strip()}\nreturn Component;\n}})()\n}});\n")


HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · WatchVote Rubis Awards Edition</title>
<link rel="icon" href="ds/watchvote/assets/logos/icon-color-check.svg" type="image/svg+xml">
<link rel="stylesheet" href="ds/watchvote/styles.css">
<style>
body{{margin:0;background:var(--bg-whisper, #faf7f2);font-family:'Jost',system-ui,sans-serif}}
{extra_css}
</style>
</head>
<body>
"""

SCRIPTS = """<script src="vendor/react.production.min.js"></script>
<script src="vendor/react-dom.production.min.js"></script>
<script src="ds/watchvote/ds-bundle.js"></script>
<script src="js/dc-lite.js"></script>
<script src="js/components.js"></script>
"""

SCREENS = [
    {"id": "phase-1", "label": "Phase 1 · Nominations", "component": "Main", "props": {}},
    {"id": "phase-1-confirm", "label": "Phase 1 · Confirm picks", "component": "Main", "props": {"demo": "confirm"}},
    {"id": "phase-1-submitted", "label": "Phase 1 · Picks submitted", "component": "Main", "props": {"demo": "submitted"}},
    {"id": "nominations-complete", "label": "Nominations complete", "component": "Interlude", "props": {"stage": "phase1-closed"}},
    {"id": "phase-2", "label": "Phase 2 · Final vote", "component": "Phase2", "props": {}},
    {"id": "final-vote-closed", "label": "Final vote closed", "component": "Interlude", "props": {"stage": "phase2-closed"}},
    {"id": "vote-card", "label": "Vote card", "component": "VoteCard", "props": {}},
    {"id": "winners", "label": "Winners", "component": "Winners", "props": {}},
]

APP_CSS = """
body.framed{background:#e9e4dd}
body.framed #app{width:390px;margin:32px auto 128px;background:#fff;box-shadow:0 8px 32px rgba(14,21,42,.16);border-radius:16px;overflow:hidden}
body[data-view=card]{background:#e9e4dd}
#wv-stage{display:flex;justify-content:center;padding:32px 0}
#wv-card{width:1080px;height:1920px;transform-origin:top center;flex-shrink:0;box-shadow:0 8px 32px rgba(14,21,42,.16)}

#wv-bar{position:fixed;left:24px;bottom:24px;z-index:1000;display:flex;align-items:flex-start;gap:8px;padding:8px;border-radius:16px;background:#0e152a;color:#fff;box-shadow:0 8px 32px rgba(14,21,42,.32);font-family:'Jost',system-ui,sans-serif}
#wv-bar[data-open=false] .wv-controls{display:none}
#wv-bar[data-open=false]{padding:4px}
.wv-controls{display:flex;flex-direction:column;align-items:stretch;gap:8px}
.wv-field{position:relative;display:flex;align-items:center}
.wv-field label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
#wv-screen{appearance:none;-webkit-appearance:none;min-height:44px;width:240px;padding:0 40px 0 16px;border:0;border-radius:10px;background:rgba(255,255,255,.1);color:#fff;font:500 15px/1.2 'Jost',system-ui,sans-serif;cursor:pointer}
#wv-screen option{color:#0e152a;background:#fff}
.wv-field svg{position:absolute;right:14px;pointer-events:none}
.wv-seg{display:flex;align-self:flex-start;padding:4px;border-radius:10px;background:rgba(255,255,255,.1);gap:4px}
.wv-seg button{all:unset;box-sizing:border-box;width:44px;min-height:36px;justify-content:center;border-radius:7px;display:flex;align-items:center;gap:8px;font:500 15px/1 'Jost',system-ui,sans-serif;color:rgba(255,255,255,.8);cursor:pointer}
.wv-seg button[aria-pressed=true]{background:#fff;color:#0e152a}
.wv-seg button:disabled{opacity:.4;cursor:default}
#wv-toggle{all:unset;box-sizing:border-box;width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer}
#wv-toggle:hover,.wv-seg button:not([aria-pressed=true]):not(:disabled):hover{background:rgba(255,255,255,.12)}
#wv-bar :focus-visible{outline:2px solid #fff;outline-offset:2px}
#wv-bar[data-open=false] #wv-toggle .wv-close{display:none}
#wv-bar[data-open=true] #wv-toggle .wv-open{display:none}
@media (max-width:767px){
  #wv-bar{left:16px;bottom:16px}
  #wv-bar[data-open=false]{left:8px;bottom:auto;top:50%;transform:translateY(-50%)}
  #wv-bar[data-open=true]{right:16px}
  #wv-bar[data-open=true] .wv-controls{flex:1;min-width:0}
  .wv-seg{display:none}
  #wv-screen{min-width:0;width:100%}
  .wv-field{flex:1;min-width:0}
}
"""

ICON_DESKTOP = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" stroke-width="1.5"></rect><path d="M8 20h8M12 16v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg>'
ICON_MOBILE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" stroke-width="1.5"></rect><path d="M11 18h2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg>'
ICON_CHEVRON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
ICON_CLOSE = '<svg class="wv-close" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"></path></svg>'
ICON_OPEN = '<svg class="wv-open" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.5"></rect><rect x="13" y="4" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.5"></rect><rect x="4" y="13" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.5"></rect><rect x="13" y="13" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.5"></rect></svg>'


def app():
    bar = f"""<div id="app"></div>
<div id="wv-bar" role="region" aria-label="Screen controls" data-open="true">
<div class="wv-controls">
<div class="wv-field"><label for="wv-screen">Screen</label><select id="wv-screen"></select>{ICON_CHEVRON}</div>
<div class="wv-seg" role="group" aria-label="Device">
<button type="button" data-device="desktop" aria-pressed="true" aria-label="Desktop" title="Desktop">{ICON_DESKTOP}</button>
<button type="button" data-device="mobile" aria-pressed="false" aria-label="Mobile" title="Mobile">{ICON_MOBILE}</button>
</div>
</div>
<button type="button" id="wv-toggle" aria-expanded="true" aria-label="Hide screen controls">{ICON_CLOSE}{ICON_OPEN}</button>
</div>
<script>window.WV_SCREENS = {json.dumps(SCREENS, ensure_ascii=False)};</script>
{SCRIPTS}<script src="js/viewer.js"></script>
</body>
</html>
"""
    return HEAD.format(title="WatchVote Rubis Awards Edition", extra_css=APP_CSS) + bar


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    (OUT / "js").mkdir(parents=True)
    (OUT / "vendor").mkdir()
    # GitHub Pages runs Jekyll when .nojekyll is missing, and Jekyll drops files whose names start with "_"
    shutil.copytree(HERE / "ds-src", OUT / "ds" / "watchvote", ignore=shutil.ignore_patterns("_ds_bundle.js"))
    shutil.copy(HERE / "ds-src" / "_ds_bundle.js", OUT / "ds" / "watchvote" / "ds-bundle.js")
    shutil.copytree(HERE / "assets", OUT / "assets")
    shutil.copy("/home/claude/vendor/react-18.3.1/umd/react.production.min.js", OUT / "vendor")
    shutil.copy("/home/claude/vendor/react-dom-18.3.1/umd/react-dom.production.min.js", OUT / "vendor")
    shutil.copy("/home/claude/vendor/react-18.3.1/LICENSE", OUT / "vendor" / "LICENSE-react.txt")
    shutil.copy(HERE / "src" / "dc-lite.js", OUT / "js")
    shutil.copy(HERE / "src" / "viewer.js", OUT / "js")
    (OUT / "js" / "components.js").write_text("".join(extract(n) for n in COMPONENTS))
    (OUT / ".nojekyll").write_text("")
    (OUT / "index.html").write_text(app())
    print("built viewer with", len(SCREENS), "screens")


if __name__ == "__main__":
    main()
