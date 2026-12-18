import json
from common import *
from data import CATS, FINAL
RUBY = "#6E5A46"  # Rubis gold #907B64, darkened for text contrast

# ---------------- Interlude ----------------
def interlude_body():
    def block(mobile):
        pad = "40px 16px 64px" if mobile else "64px 24px 80px"
        cpad = "32px 16px" if mobile else "48px"
        h2 = 32 if mobile else 40
        return f'''<div style="max-width: 880px; margin: 0 auto; box-sizing: border-box; padding: {pad}; display: flex; flex-direction: column; gap: 40px">
<section role="status" style="background: var(--bg-primary); border-radius: 10px; box-shadow: inset 0 0 0 1px var(--border-subtle); padding: {cpad}; display: flex; flex-direction: column; align-items: center; gap: 16px; text-align: center">
<span style="width: 56px; height: 56px; border-radius: 999px; background: var(--brand-accent); color: var(--text-on-dark); display: flex; align-items: center; justify-content: center">{check(28)}</span>
<h2 style="margin: 0; font-family: var(--font-display); font-weight: 700; font-size: {h2}px; line-height: 1.1; color: var(--text-brand); text-wrap: balance">{{{{ statusTitle }}}}</h2>
<p style="margin: 0; max-width: 560px; font-size: 16px; line-height: 1.5; color: var(--text-secondary); text-wrap: balance">{{{{ statusBody }}}}</p>
<div style="display: flex; align-items: center; justify-content: center; gap: 12px; flex-wrap: wrap; margin-top: 8px">
<div style="min-height: 56px; box-sizing: border-box; display: flex; align-items: center; gap: 8px; padding: 0 20px; border-radius: 10px; background: var(--bg-secondary)">
<span style="font-weight: 500; font-size: 14px; letter-spacing: 0.04em; text-transform: uppercase; color: var(--text-accent)">{{{{ dateLabel }}}}</span>
<span style="font-weight: 600; font-size: 16px; color: var(--text-brand)">{{{{ dateValue }}}}</span>
</div>
<div style="display: flex; gap: 12px">
{X("Button", 'variant="primary" size="small"', "REMIND ME")}
<button type="button" aria-label="Share" style="all: unset; cursor: pointer; box-sizing: border-box; width: 56px; height: 56px; border-radius: 10px; box-shadow: inset 0 0 0 1px var(--brand-primary); display: flex; align-items: center; justify-content: center; color: var(--brand-primary)"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.5"></circle><circle cx="6" cy="12" r="2.5"></circle><circle cx="18" cy="19" r="2.5"></circle><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"></path></g></svg></button>
</div>
</div>
</section>
<sc-if value="{{{{ isFinal }}}}" hint-placeholder-val="{{{{ false }}}}">
<div style="display: flex; justify-content: center">
{X("Button", 'variant="dark" size="large" icon-right="{{ true }}"', "DOWNLOAD YOUR VOTE CARD")}
</div>
</sc-if>
</div>'''
    return f'''<div style="position: relative; width: 100%; min-height: 100%; background: var(--bg-whisper); font-family: var(--font-sans); color: var(--text-primary)">
{nav()}
<sc-if value="{{{{ isDesktop }}}}" hint-placeholder-val="{{{{ true }}}}">
{hero(False, "{{ kicker }}", "WatchVote Rubis Awards Edition", "{{ heroSub }}")}
{block(False)}
</sc-if>
<sc-if value="{{{{ isMobile }}}}" hint-placeholder-val="{{{{ false }}}}">
{hero(True, "{{ kicker }}", "WatchVote Rubis Awards Edition", "{{ heroSub }}")}
{block(True)}
</sc-if>
</div>'''

def interlude_js():
    p1 = {"cal":5,"chrono":5,"chronometric":3,"energy":5,"escapement":0,"materials":5,"display":5,"function":2,"architecture":5,"finishing":5,"striking":0}
    p2skip = {"striking"}
    rows1, rows2 = [], []
    for c in CATS:
        cid, name, noms = c
        if len(noms) <= 5:
            rows1.append([name, "All 5 nominees advance", 0])
        else:
            k = p1[cid]
            rows1.append([name, f"{k} pick{'s' if k!=1 else ''}" if k else "Not voted", 1 if k else 0])
        f = FINAL[cid]
        if cid in p2skip:
            rows2.append([name, "Not voted", 0])
        else:
            w = noms[f[0][f[1]]]
            rows2.append([name, f"{w[0]} {w[1]}", 1])
    return f'''const NAV = {json.dumps(NAV_ITEMS, ensure_ascii=False)};
const ROWS1 = {json.dumps(rows1, ensure_ascii=False)};
const ROWS2 = {json.dumps(rows2, ensure_ascii=False)};
{STEPS_JS}
class Component extends DCLogic {{
  renderVals() {{
    const mobile = (this.props.layout ?? 'desktop') === 'mobile';
    const p2 = (this.props.stage ?? 'phase1-closed') === 'phase2-closed';
    const src = p2 ? ROWS2 : ROWS1;
    const voted = src.filter((r) => r[2]).length;
    return {{
      isDesktop: !mobile, isMobile: mobile, navItems: NAV,
      steps: makeSteps(p2 ? 3 : 2), isFinal: p2,
      kicker: p2 ? 'Thank you for voting in the' : 'You’ve completed Phase 1 for the',
      heroSub: p2 ? 'The final vote is closed. The collectors’ choice will be revealed next to the jury’s verdict.' : 'Thank you for your picks. The community’s finalists will be announced on January 11, 2027.',
      statusTitle: p2 ? 'The final vote is closed' : 'Your nominations are complete',
      statusBody: p2 ? 'Thank you for voting. The collectors’ winners will be announced on February 7, 2027, side by side with the Rubis Awards jury’s choices.' : 'Thank you for voting. The community’s 60 finalists, five per category, will be revealed when the final vote opens on January 11, 2027.',
      dateLabel: p2 ? 'Winners announced' : 'Final vote opens',
      dateValue: p2 ? 'February 7, 2027' : 'January 11, 2027',
      ballotTitle: p2 ? 'Your final votes' : 'Your picks',
      ballotMeta: p2 ? 'You voted in ' + voted + ' of 12 categories.' : 'You voted in ' + voted + ' of 11 open categories.',
      rows: src.map((r, i) => ({{ cat: r[0], value: r[1], done: !!r[2], tone: r[2] ? 'var(--text-primary)' : 'var(--text-secondary)', border: i ? '1px solid var(--border-subtle)' : 'none' }}))
    }};
  }}
}}'''

def build_interlude():
    props = {"layout":{"editor":"enum","options":["desktop","mobile"],"default":"desktop"},
             "stage":{"editor":"enum","options":["phase1-closed","phase2-closed"],"default":"phase1-closed"},
             "$preview":{"width":1440,"height":1120}}
    return head("Rubis Awards · Between phases") + interlude_body() + tail(props, interlude_js())

# ---------------- Winners ----------------
def logo_mark(sz):
    return f'<img src="/_blob/a684e5ac032e848a846ce7e659f3840a" alt="" style="width: {sz}px; height: {sz}px; display: block; flex-shrink: 0">'

def winners_body():
    def label(side, mobile):
        fs = 14
        if side == "wv":
            return f'''<span style="display: inline-flex; align-items: center; gap: 8px; align-self: {'center' if mobile else 'flex-start'}; font-weight: 600; font-size: {fs}px; line-height: 1.2; letter-spacing: 0.04em; text-transform: uppercase; color: var(--text-brand)"><img src="/_blob/4724df5f10d8a9e5803dfacb59227c89" alt="" aria-hidden="true" style="display: block; width: 24px; height: 24px; object-fit: contain">{'WatchVote' if mobile else 'WatchVote choice'}</span>'''
        return f'''<span style="display: inline-flex; align-items: center; gap: 8px; align-self: {'center' if mobile else 'flex-start'}; font-weight: 600; font-size: {fs}px; line-height: 1.2; letter-spacing: 0.04em; text-transform: uppercase; color: {RUBY}"><img src="/_blob/c15ba444b08b4f02bda3c91e50036bde" alt="" aria-hidden="true" style="display: block; width: 24px; height: 28px; object-fit: contain">{'Jury' if mobile else 'Rubis Awards jury'}</span>'''
    def half(side, mobile):
        w = "w" if side == "wv" else "j"
        bg = "var(--bg-primary)" if side == "wv" else "var(--bg-secondary)"
        img = f'''<div style="position: relative; {'width: 100%' if mobile else 'width: 160px; flex-shrink: 0'}; aspect-ratio: 1 / 1; border-radius: 6px; overflow: hidden; background: var(--bg-primary)">
<sc-if value="{{{{ c.{w}HasImg }}}}" hint-placeholder-val="{{{{ false }}}}"><img src="{{{{ c.{w}Img }}}}" alt="{{{{ c.{w}Alt }}}}" style="width: 100%; height: 100%; object-fit: contain; display: block"></sc-if>
<sc-if value="{{{{ c.{w}NoImg }}}}" hint-placeholder-val="{{{{ true }}}}"><div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: var(--bg-whisper); color: var(--neutral-400)">{X("Icon", f'name="IconWatch" size="{{{{ {40 if mobile else 48} }}}}"')}</div></sc-if>
</div>'''
        text = f'''<div style="display: flex; flex-direction: column; gap: {'6px' if mobile else '8px'}; min-width: 0; {'text-align: center; align-items: center' if mobile else ''}">
{label(side, mobile)}
<span style="font-family: var(--font-display); font-style: italic; font-weight: 600; font-size: {14 if mobile else 16}px; line-height: 1.25; color: var(--text-accent)">{{{{ c.{w}Brand }}}}</span>
<span style="font-family: var(--font-display); font-weight: 700; font-size: {16 if mobile else 21}px; line-height: 1.25; color: var(--text-brand); text-wrap: balance">{{{{ c.{w}Model }}}}</span>
</div>'''
        if mobile:
            return f'<div style="background: {bg}; padding: 12px 12px 16px; display: flex; flex-direction: column; gap: 12px; min-width: 0">{img}{text}</div>'
        return f'<div style="background: {bg}; padding: 24px {"48px 24px 24px" if side=="wv" else "24px 24px 48px"}; display: flex; align-items: center; gap: 24px; min-width: 0">{img}{text}</div>'

    def vs(mobile):
        s = 40 if mobile else 48
        top = "top: 92px" if mobile else "top: 50%"
        return f'''<span aria-hidden="true" style="position: absolute; left: 50%; {top}; transform: translate(-50%, -50%); width: {s}px; height: {s}px; border-radius: 999px; background: var(--bg-primary); box-shadow: inset 0 0 0 1px var(--brand-accent); display: flex; align-items: center; justify-content: center; font-family: var(--font-sans); font-weight: 500; font-size: {14 if mobile else 16}px; letter-spacing: 0.04em; color: var(--text-accent)">VS</span>'''

    def section(mobile):
        h2 = 24 if mobile else 32
        badge = f'''<sc-if value="{{{{ c.agree }}}}" hint-placeholder-val="{{{{ false }}}}"><span style="display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px; background: var(--feedback-success-bg); color: var(--feedback-success-text); font-weight: 500; font-size: 14px; line-height: 1.2">{check(16)}Collectors and jury agree</span></sc-if>'''
        return f'''<sc-for list="{{{{ results }}}}" as="c" hint-placeholder-count="12">
<section id="{{{{ c.anchor }}}}" style="display: flex; flex-direction: column; gap: 16px; scroll-margin-top: 80px">
<div style="display: flex; align-items: {'flex-start' if mobile else 'center'}; flex-direction: {'column' if mobile else 'row'}; justify-content: space-between; gap: {'8px' if mobile else '16px'}; padding-bottom: 12px; border-bottom: 1px solid var(--border-subtle)">
<h2 style="margin: 0; font-family: var(--font-display); font-weight: 700; font-size: {h2}px; line-height: 1.15; color: var(--text-brand); text-wrap: balance">{{{{ c.name }}}}</h2>
{badge}
</div>
<div style="position: relative; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border-radius: 10px; overflow: hidden; box-shadow: inset 0 0 0 1px var(--border-subtle)">
{half("wv", mobile)}
{half("j", mobile)}
{vs(mobile)}
</div>
</section>
</sc-for>'''

    side = '''<aside aria-label="Categories" style="flex: 0 0 288px; width: 288px; position: sticky; top: 24px; align-self: flex-start; display: flex; flex-direction: column; gap: 16px">
<span style="font-weight: 500; font-size: 14px; line-height: 1; letter-spacing: 0.04em; text-transform: uppercase; color: var(--text-accent); padding: 0 8px">Categories</span>
<nav aria-label="Category list" style="display: flex; flex-direction: column; gap: 0">
<sc-for list="{{ results }}" as="c" hint-placeholder-count="12">
<a href="#{{ c.anchor }}" style="display: flex; align-items: flex-start; gap: 8px; padding: 6px 8px; border-radius: 6px; font-size: 15px; line-height: 1.35; color: var(--text-brand); text-decoration: none">{{ c.name }}</a>
</sc-for>
</nav>
</aside>'''

    def summary(mobile):
        return f'''<div style="display: flex; align-items: center; gap: 16px; padding: {'16px' if mobile else '16px 24px'}; {'margin: 0 16px; ' if mobile else ''}border-radius: 10px; background: var(--bg-primary); box-shadow: inset 0 0 0 1px var(--border-subtle)">
<p style="margin: 0; font-size: {16 if mobile else 18}px; line-height: 1.45; color: var(--text-primary); text-wrap: pretty">{{{{ summaryText }}}}</p>
</div>'''

    jump = f'''<div style="position: sticky; top: 0; z-index: 6; padding: 8px 16px; background: var(--bg-primary); box-shadow: 0 1px 0 var(--border-subtle)">
<button type="button" onClick="{{{{ openSheet }}}}" style="all: unset; cursor: pointer; box-sizing: border-box; width: 100%; min-height: 48px; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; border-radius: 8px; background: var(--bg-whisper); box-shadow: inset 0 0 0 1px var(--border-subtle); font-weight: 500; font-size: 16px; color: var(--text-brand)">Jump to a category<span style="display: flex; color: var(--brand-primary)">{X("Icon", 'name="IconChevronDown" size="{{ 20 }}"')}</span></button>
</div>'''
    sheet = f'''<sc-if value="{{{{ sheetOpen }}}}" hint-placeholder-val="{{{{ false }}}}">
<div style="position: fixed; inset: 0; z-index: 40; background: rgba(14,21,42,0.55); display: flex; align-items: flex-end">
<div role="dialog" aria-modal="true" aria-label="Categories" style="width: 100%; max-height: 85%; overflow: auto; box-sizing: border-box; background: var(--bg-primary); border-radius: 16px 16px 0 0; padding: 8px 16px 24px; display: flex; flex-direction: column; gap: 4px">
<div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 0">
<span style="font-family: var(--font-display); font-weight: 700; font-size: 24px; color: var(--text-brand)">Categories</span>
<button type="button" aria-label="Close" onClick="{{{{ closeSheet }}}}" style="all: unset; cursor: pointer; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: var(--brand-primary)">{X("Icon", 'name="IconClose" size="{{ 24 }}"')}</button>
</div>
<sc-for list="{{{{ results }}}}" as="c" hint-placeholder-count="12">
<a href="#{{{{ c.anchor }}}}" onClick="{{{{ closeSheet }}}}" style="display: flex; align-items: center; min-height: 48px; padding: 8px 12px; border-radius: 6px; font-size: 16px; line-height: 1.35; color: var(--text-brand); text-decoration: none">{{{{ c.name }}}}</a>
</sc-for>
</div>
</div>
</sc-if>'''

    hero_sub = "The results are in. See how the collectors’ voice measures against the Rubis Awards jury."
    return f'''<div style="position: relative; width: 100%; min-height: 100%; background: var(--bg-whisper); font-family: var(--font-sans); color: var(--text-primary)">
{nav()}
<sc-if value="{{{{ isDesktop }}}}" hint-placeholder-val="{{{{ true }}}}">
{hero(False, "WatchVote Rubis Awards Edition", "Winners", hero_sub)}
<div style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding: 64px 64px 80px; display: flex; flex-wrap: wrap; gap: 48px; align-items: flex-start">
{side}
<main style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 48px">
{summary(False)}
{section(False)}
</main>
</div>
</sc-if>
<sc-if value="{{{{ isMobile }}}}" hint-placeholder-val="{{{{ false }}}}">
{hero(True, "WatchVote Rubis Awards Edition", "Winners", hero_sub)}
<div style="display: flex; flex-direction: column; gap: 32px; padding-bottom: 48px">
{jump}
{summary(True)}
<div style="display: flex; flex-direction: column; gap: 40px; padding: 0 16px">
{section(True)}
</div>
</div>
{sheet}
</sc-if>
</div>'''

def winners_js():
    res = []
    for cid, name, noms in CATS:
        f = FINAL[cid]
        w = noms[f[0][f[1]]]; j = noms[f[0][f[2]]]
        res.append({"id":cid,"name":name,"w":list(w),"j":list(j)})
    return f'''const NAV = {json.dumps(NAV_ITEMS, ensure_ascii=False)};
const RES = {json.dumps(res, ensure_ascii=False)};
{STEPS_JS}
class Component extends DCLogic {{
  renderVals() {{
    const self = this;
    const mobile = (this.props.layout ?? 'desktop') === 'mobile';
    const st = this.state || {{}};
    const results = RES.map((r) => {{
      const agree = r.w[0] === r.j[0] && r.w[1] === r.j[1];
      return {{ name: r.name, anchor: 'cat-' + r.id, agree,
        wBrand: r.w[0], wModel: r.w[1], wAlt: r.w[0] + ' ' + r.w[1], wImg: r.w[2] || '', wHasImg: !!r.w[2], wNoImg: !r.w[2],
        jBrand: r.j[0], jModel: r.j[1], jAlt: r.j[0] + ' ' + r.j[1], jImg: r.j[2] || '', jHasImg: !!r.j[2], jNoImg: !r.j[2] }};
    }});
    const agreed = results.filter((r) => r.agree).length;
    return {{
      isDesktop: !mobile, isMobile: mobile, navItems: NAV, steps: makeSteps(4), results,
      summaryText: 'Collectors and the Rubis Awards jury agreed in ' + agreed + ' of 12 categories.',
      sheetOpen: mobile && !!st.sheet,
      openSheet: () => self.setState({{ sheet: true }}),
      closeSheet: () => self.setState({{ sheet: false }})
    }};
  }}
}}'''

def build_winners():
    props = {"layout":{"editor":"enum","options":["desktop","mobile"],"default":"desktop"},"$preview":{"width":1440,"height":4640}}
    return head("Rubis Awards · Winners") + winners_body() + tail(props, winners_js())

def wrapper(title, comp, attrs, w, h):
    body = f'''<div style="width: 100%; min-height: 100%">
<dc-import name="{comp}" {attrs} hint-size="100%,{h}px"></dc-import>
</div>'''
    return head(title) + body + tail({"$preview":{"width":w,"height":h}}, "class Component extends DCLogic {\n  renderVals() { return {}; }\n}")
