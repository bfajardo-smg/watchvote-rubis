from common import head, tail, LOGO_SLOGAN
from data import CATS, FINAL
LOGO = LOGO_SLOGAN.rstrip('#')
rows=[]
for cid,name,noms in CATS:
    if cid=='striking': continue
    f=FINAL[cid]; w=noms[f[0][f[1]]]
    rows.append((name,w[0],w[1]))
def item(r):
    return f'''<div style="display: flex; gap: 20px; align-items: flex-start; min-width: 0">
<div data-picture-slot="contain" style="width: 128px; height: 128px; flex-shrink: 0; border-radius: 10px; background: var(--bg-primary); box-shadow: inset 0 0 0 1px var(--border-subtle); display: flex; align-items: center; justify-content: center; font-size: 14px; color: var(--text-secondary)">Watch</div>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0">
<span style="font-weight: 500; font-size: 16px; line-height: 1.25; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-accent)">{r[0]}</span>
<span style="font-family: var(--font-display); font-style: italic; font-weight: 600; font-size: 22px; line-height: 1.2; color: var(--text-accent)">{r[1]}</span>
<span style="font-family: var(--font-display); font-weight: 700; font-size: 28px; line-height: 1.15; color: var(--text-brand); text-wrap: balance">{r[2]}</span>
</div>
</div>'''
body=f'''<div style="width: 1080px; height: 1920px; box-sizing: border-box; padding: 96px 80px 88px; background: var(--warm-300); font-family: var(--font-sans); color: var(--text-brand); display: flex; flex-direction: column; gap: 56px">
<div style="display: flex; align-items: center; gap: 32px">
<img src="{LOGO}" alt="WatchVote by Collectors" style="height: 88px; width: auto; display: block">
<span aria-hidden="true" style="width: 1px; height: 72px; background: var(--neutral-400)"></span>
<img src="/_blob/16556250ca6bf0c5393427f10729c792" alt="Rubis Awards for Excellence in Watchmaking" style="height: 80px; width: auto; display: block">
</div>
<div style="display: flex; align-items: center; gap: 32px">
<div data-picture-slot style="width: 112px; height: 112px; flex-shrink: 0; border-radius: 999px; background: var(--bg-secondary); box-shadow: 0 0 0 4px var(--brand-accent); display: flex; align-items: center; justify-content: center; font-size: 14px; color: var(--text-secondary)">Avatar</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<h1 style="margin: 0; font-family: var(--font-display); font-weight: 700; font-size: 96px; line-height: 1; color: var(--text-brand)">My Vote Card</h1>
<p style="margin: 0; font-size: 24px; line-height: 1.3; color: var(--text-secondary)">My final picks as a WatchVote collector</p>
</div>
</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 48px; row-gap: 32px; align-content: space-between; flex-grow: 1">
{chr(10).join(item(r) for r in rows)}
</div>
<div style="display: flex; align-items: baseline; gap: 16px; padding-top: 32px; border-top: 1px solid var(--neutral-400); font-weight: 600; font-size: 36px; line-height: 1; letter-spacing: 0.02em; text-transform: uppercase">
<span style="color: var(--text-brand)">Winners announced</span><span style="color: var(--text-accent)">Feb 7, 2027</span>
</div>
</div>'''
def build_votecard():
    return head("My Vote Card") + body + tail({"$preview":{"width":1080,"height":1920}}, "class Component extends DCLogic {\n  renderVals() { return {}; }\n}")
