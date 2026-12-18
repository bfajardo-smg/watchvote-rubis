import json
from common import *
from data import CATS, FINAL

def card(mobile, multi):
    pad = 12 if mobile else 16
    gap = 12 if mobile else 16
    bsz = 14 if mobile else 16
    msz = 18 if mobile else 20
    icon = 40 if mobile else 56
    badge = f'''<sc-if value="{{{{ item.selected }}}}" hint-placeholder-val="{{{{ false }}}}">
<span aria-label="Pick number {{{{ item.order }}}}" style="position: absolute; top: 8px; left: 8px; width: 32px; height: 32px; border-radius: 999px; background: var(--brand-accent); color: var(--text-on-dark); display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 16px">{{{{ item.order }}}}</span>
</sc-if>''' if multi else ''
    return f'''<article style="background: var(--bg-primary); border-radius: 10px; box-shadow: {{{{ item.ring }}}}; padding: {pad}px; display: flex; flex-direction: column; gap: {gap}px; min-width: 0">
<div style="position: relative; aspect-ratio: 1 / 1; border-radius: 6px; overflow: hidden; background: var(--bg-primary)">
<sc-if value="{{{{ item.hasImg }}}}" hint-placeholder-val="{{{{ false }}}}"><img src="{{{{ item.img }}}}" alt="{{{{ item.alt }}}}" style="width: 100%; height: 100%; object-fit: contain; display: block"></sc-if>
<sc-if value="{{{{ item.noImg }}}}" hint-placeholder-val="{{{{ true }}}}">
<div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: var(--bg-whisper); color: var(--neutral-400)">
{X("Icon", f'name="IconWatch" size="{{{{ {icon} }}}}"')}
</div>
</sc-if>
{badge}
</div>
<div style="display: flex; flex-direction: column; gap: 4px; text-align: center; flex-grow: 1">
<span style="font-family: var(--font-display); font-style: italic; font-weight: 600; font-size: {bsz}px; line-height: 1.25; color: var(--text-accent)">{{{{ item.brand }}}}</span>
<span style="font-family: var(--font-display); font-weight: 700; font-size: {msz}px; line-height: 1.25; color: var(--text-brand); text-wrap: balance">{{{{ item.model }}}}</span>
</div>
<sc-if value="{{{{ item.showBtn }}}}" hint-placeholder-val="{{{{ true }}}}">
{X("Button", 'variant="{{ item.variant }}" size="small" disabled="{{ item.disabled }}" on-click="{{ item.toggle }}"', "{{ item.label }}")}
</sc-if>
<sc-if value="{{{{ item.picked }}}}" hint-placeholder-val="{{{{ false }}}}">
<div style="min-height: 56px; box-sizing: border-box; padding: 8px 12px; border-radius: 10px; box-shadow: inset 0 0 0 1px var(--brand-primary); display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 500; font-size: {bsz}px; line-height: 1.2; text-align: center; color: var(--brand-primary)">{check(16)}<span>{{{{ pickedLabel }}}}</span></div>
</sc-if>
</article>'''

SIDEBAR = '''<aside aria-label="Categories" style="flex: 0 0 288px; width: 288px; position: sticky; top: 24px; align-self: flex-start; display: flex; flex-direction: column; gap: 16px">
<div style="background: var(--bg-primary); border-radius: 10px; box-shadow: inset 0 0 0 1px var(--border-subtle); padding: 16px; display: flex; flex-direction: column; gap: 8px">
<span style="font-weight: 500; font-size: 14px; line-height: 1; letter-spacing: 0.04em; text-transform: uppercase; color: var(--text-accent)">Your progress</span>
<span style="font-family: var(--font-display); font-weight: 700; font-size: 24px; line-height: 1.25; color: var(--text-brand)">{{ progressLabel }}</span>
<div aria-hidden="true" style="height: 8px; border-radius: 999px; background: var(--bg-secondary); overflow: hidden"><div style="height: 8px; width: {{ progressPct }}; background: var(--brand-accent); border-radius: 999px"></div></div>
</div>
<nav aria-label="Category list" style="display: flex; flex-direction: column; gap: 0">
<sc-for list="{{ cats }}" as="c" hint-placeholder-count="12">
<button type="button" aria-label="{{ c.aria }}" onClick="{{ c.go }}" style="all: unset; box-sizing: border-box; cursor: pointer; display: flex; align-items: flex-start; gap: 8px; width: 100%; padding: 6px 8px; border-radius: 6px; background: {{ c.bg }}">
<span aria-hidden="true" title="{{ c.statusLabel }}" style="width: 16px; height: 16px; flex-shrink: 0; margin-top: 2px; display: flex">
<sc-if value="{{ c.isDone }}" hint-placeholder-val="{{ false }}"><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" style="fill: var(--brand-accent)"></circle><path d="M4.6 8.2l2.2 2.2 4.6-4.8" style="fill: none; stroke: #fff; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round"></path></svg></sc-if>
<sc-if value="{{ c.isPartial }}" hint-placeholder-val="{{ false }}"><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" style="fill: none; stroke: var(--neutral-400); stroke-width: 1.5"></circle><circle cx="8" cy="8" r="6.5" transform="rotate(-90 8 8)" stroke-dasharray="{{ c.dash }}" style="fill: none; stroke: var(--brand-accent); stroke-width: 3"></circle></svg></sc-if>
<sc-if value="{{ c.isAuto }}" hint-placeholder-val="{{ false }}"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 4l4 4-4 4M9 4l4 4-4 4" style="fill: none; stroke: var(--text-secondary); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round"></path></svg></sc-if>
<sc-if value="{{ c.isEmpty }}" hint-placeholder-val="{{ true }}"><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" style="fill: none; stroke: var(--neutral-400); stroke-width: 1.5"></circle></svg></sc-if>
</span>
<span style="flex: 1 1 auto; min-width: 0; font-size: 15px; line-height: 1.35; font-weight: {{ c.weight }}; color: var(--text-brand)">{{ c.name }}</span>
</button>
</sc-for>
</nav>
</aside>'''

def catheader(mobile):
    if not mobile:
        return '''<header style="display: flex; flex-direction: column; gap: 8px; padding-bottom: 24px; border-bottom: 1px solid var(--border-subtle)">
<span style="font-weight: 500; font-size: 14px; line-height: 1; letter-spacing: 0.04em; text-transform: uppercase; color: var(--text-accent)">Category {{ catNum }} of 12</span>
<h2 style="margin: 0; font-family: var(--font-display); font-weight: 700; font-size: 40px; line-height: 1.1; color: var(--text-brand); text-wrap: balance">{{ catName }}</h2>
</header>'''
    return '''<header style="display: flex; flex-direction: column; gap: 8px; padding: 0 16px">
<h2 style="margin: 0; font-family: var(--font-display); font-weight: 700; font-size: 32px; line-height: 1.1; color: var(--text-brand); text-wrap: balance">{{ catName }}</h2>
</header>'''

def notice(mobile):
    pad = "16px" if mobile else "16px 24px"
    m = "0 16px" if mobile else "0"
    return f'''<sc-if value="{{{{ showNotice }}}}" hint-placeholder-val="{{{{ false }}}}">
<div role="status" style="margin: {m}; display: flex; align-items: center; gap: 16px; padding: {pad}; border-radius: 10px; background: var(--bg-primary); box-shadow: inset 0 0 0 1px var(--border-subtle)">
<span style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 999px; background: var(--brand-accent); color: var(--text-on-dark); display: flex; align-items: center; justify-content: center">{check(20)}</span>
<span style="font-size: 16px; line-height: 1.5; color: var(--text-primary); text-wrap: pretty">{{{{ noticeText }}}}</span>
</div>
</sc-if>'''

def grid(mobile, multi, cols):
    if mobile:
        g = 'display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; padding: 0 16px'
    else:
        g = f'display: grid; grid-template-columns: repeat({cols}, minmax(0, 1fr)); gap: 16px'
    return f'''<div style="{g}">
<sc-for list="{{{{ items }}}}" as="item" hint-placeholder-count="8">
{card(mobile, multi)}
</sc-for>
</div>'''

def bar(mobile, multi):
    slots = '''<div aria-hidden="true" style="display: flex; gap: 8px">
<sc-for list="{{ slots }}" as="sl" hint-placeholder-count="5">
<span style="width: SZpx; height: SZpx; box-sizing: border-box; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 14px; background: {{ sl.bg }}; color: {{ sl.fg }}; box-shadow: {{ sl.ring }}">{{ sl.num }}</span>
</sc-for>
</div>''' if multi else ''
    if not mobile:
        return f'''<sc-if value="{{{{ showBar }}}}" hint-placeholder-val="{{{{ true }}}}">
<div style="position: sticky; bottom: 24px; z-index: 5; display: flex; align-items: center; gap: 24px; padding: 16px 16px 16px 24px; border-radius: 10px; background: var(--bg-primary); box-shadow: inset 0 0 0 1px var(--border-subtle), 0 8px 24px rgba(0,0,0,0.10)">
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1 1 auto">
<span style="font-weight: 600; font-size: 18px; line-height: 1.25; color: var(--text-brand); overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{{{{ barTitle }}}}</span>
<span style="font-size: 14px; line-height: 1.3; color: var(--text-secondary)">{{{{ barHint }}}}</span>
</div>
{X("Button", 'variant="primary" size="small" disabled="{{ cantSubmit }}" on-click="{{ openModal }}"', "{{ submitLabel }}")}
</div>
</sc-if>'''
    return f'''<sc-if value="{{{{ showBar }}}}" hint-placeholder-val="{{{{ true }}}}">
<div style="position: sticky; bottom: 0; z-index: 5; display: flex; align-items: center; gap: 12px; padding: 12px 16px; background: var(--bg-primary); box-shadow: 0 -1px 0 var(--border-subtle), 0 -8px 24px rgba(0,0,0,0.08)">
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1 1 auto">
<span style="font-weight: 600; font-size: 16px; line-height: 1.25; color: var(--text-brand); overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{{{{ barTitle }}}}</span>
<span style="font-size: 14px; line-height: 1.3; color: var(--text-secondary)">{{{{ barHint }}}}</span>
</div>
{X("Button", 'variant="primary" size="small" disabled="{{ cantSubmit }}" on-click="{{ openModal }}"', "{{ submitShort }}")}
</div>
</sc-if>'''

def pager(mobile):
    pad = "padding: 0 16px; " if mobile else ""
    return f'''<div style="{pad}display: flex; justify-content: space-between; align-items: center; gap: 16px">
<sc-if value="{{{{ hasPrev }}}}" hint-placeholder-val="{{{{ true }}}}">{X("Button", 'variant="outline" size="small" on-click="{{ prev }}"', "PREVIOUS")}</sc-if>
<sc-if value="{{{{ noPrev }}}}" hint-placeholder-val="{{{{ false }}}}"><span></span></sc-if>
{X("Button", 'variant="dark" size="small" icon-right="{{ true }}" on-click="{{ next }}"', "NEXT CATEGORY")}
</div>'''

def mobile_catbar():
    return f'''<div style="position: sticky; top: 0; z-index: 6; display: flex; align-items: center; gap: 8px; padding: 8px; background: var(--bg-primary); box-shadow: 0 1px 0 var(--border-subtle)">
<button type="button" aria-label="Previous category" onClick="{{{{ prev }}}}" style="all: unset; cursor: pointer; width: 44px; height: 44px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 8px; color: var(--brand-primary)">{X("Icon", 'name="IconArrowLeft" size="{{ 24 }}"')}</button>
<button type="button" aria-label="Choose a category" onClick="{{{{ openSheet }}}}" style="all: unset; cursor: pointer; box-sizing: border-box; flex: 1 1 auto; min-width: 0; display: flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 8px; background: var(--bg-whisper); box-shadow: inset 0 0 0 1px var(--border-subtle)">
<span style="display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1 1 auto">
<span style="font-weight: 500; font-size: 14px; line-height: 1.2; color: var(--text-accent)">{{{{ catCounter }}}}</span>
<span style="font-family: var(--font-display); font-weight: 700; font-size: 18px; line-height: 1.2; color: var(--text-brand); overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{{{{ catName }}}}</span>
</span>
<span style="color: var(--brand-primary); display: flex">{X("Icon", 'name="IconChevronDown" size="{{ 20 }}"')}</span>
</button>
<button type="button" aria-label="Next category" onClick="{{{{ next }}}}" style="all: unset; cursor: pointer; width: 44px; height: 44px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 8px; color: var(--brand-primary)">{X("Icon", 'name="IconArrowRight" size="{{ 24 }}"')}</button>
</div>'''

def sheet():
    return f'''<sc-if value="{{{{ sheetOpen }}}}" hint-placeholder-val="{{{{ false }}}}">
<div style="position: fixed; inset: 0; z-index: 40; background: rgba(14,21,42,0.55); display: flex; align-items: flex-end">
<div role="dialog" aria-modal="true" aria-label="Categories" style="width: 100%; max-height: 85%; overflow: auto; box-sizing: border-box; background: var(--bg-primary); border-radius: 16px 16px 0 0; padding: 8px 16px 24px; display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 0">
<span style="display: flex; flex-direction: column; gap: 4px">
<span style="font-family: var(--font-display); font-weight: 700; font-size: 24px; line-height: 1.2; color: var(--text-brand)">Categories</span>
<span style="font-size: 14px; color: var(--text-secondary)">{{{{ progressLabel }}}}</span>
</span>
<button type="button" aria-label="Close" onClick="{{{{ closeSheet }}}}" style="all: unset; cursor: pointer; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: var(--brand-primary)">{X("Icon", 'name="IconClose" size="{{ 24 }}"')}</button>
</div>
<sc-for list="{{{{ cats }}}}" as="c" hint-placeholder-count="12">
<button type="button" aria-label="{{{{ c.aria }}}}" onClick="{{{{ c.go }}}}" style="all: unset; box-sizing: border-box; cursor: pointer; display: flex; align-items: flex-start; gap: 8px; width: 100%; min-height: 44px; padding: 8px 12px; border-radius: 6px; background: {{{{ c.bg }}}}">
<span aria-hidden="true" title="{{{{ c.statusLabel }}}}" style="width: 16px; height: 16px; flex-shrink: 0; margin-top: 2px; display: flex">
<sc-if value="{{{{ c.isDone }}}}" hint-placeholder-val="{{{{ false }}}}"><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" style="fill: var(--brand-accent)"></circle><path d="M4.6 8.2l2.2 2.2 4.6-4.8" style="fill: none; stroke: #fff; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round"></path></svg></sc-if>
<sc-if value="{{{{ c.isPartial }}}}" hint-placeholder-val="{{{{ false }}}}"><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" style="fill: none; stroke: var(--neutral-400); stroke-width: 1.5"></circle><circle cx="8" cy="8" r="6.5" transform="rotate(-90 8 8)" stroke-dasharray="{{{{ c.dash }}}}" style="fill: none; stroke: var(--brand-accent); stroke-width: 3"></circle></svg></sc-if>
<sc-if value="{{{{ c.isAuto }}}}" hint-placeholder-val="{{{{ false }}}}"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 4l4 4-4 4M9 4l4 4-4 4" style="fill: none; stroke: var(--text-secondary); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round"></path></svg></sc-if>
<sc-if value="{{{{ c.isEmpty }}}}" hint-placeholder-val="{{{{ true }}}}"><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" style="fill: none; stroke: var(--neutral-400); stroke-width: 1.5"></circle></svg></sc-if>
</span>
<span style="flex: 1 1 auto; min-width: 0; font-size: 16px; line-height: 1.35; font-weight: {{{{ c.weight }}}}; color: var(--text-brand)">{{{{ c.name }}}}</span>
</button>
</sc-for>
</div>
</div>
</sc-if>'''

def modal():
    return f'''<sc-if value="{{{{ modalOpen }}}}" hint-placeholder-val="{{{{ false }}}}">
<div style="position: fixed; inset: 0; z-index: 50; background: rgba(14,21,42,0.55); display: flex; align-items: {{{{ modalAlign }}}}; justify-content: center; padding: {{{{ modalPad }}}}; box-sizing: border-box">
<div role="dialog" aria-modal="true" aria-labelledby="confirm-title" style="width: 100%; max-width: 560px; box-sizing: border-box; background: var(--bg-primary); border-radius: {{{{ modalRadius }}}}; padding: {{{{ modalInner }}}}; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 8px">
<h3 id="confirm-title" style="margin: 0; font-family: var(--font-display); font-weight: 700; font-size: 32px; line-height: 1.15; color: var(--text-brand); text-wrap: balance">{{{{ modalTitle }}}}</h3>
<p style="margin: 0; font-size: 16px; line-height: 1.5; color: var(--text-secondary); text-wrap: pretty">{{{{ modalBody }}}}</p>
</div>
<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; border-radius: 10px; box-shadow: inset 0 0 0 1px var(--border-subtle)">
<sc-for list="{{{{ pickList }}}}" as="p" hint-placeholder-count="5">
<li style="display: flex; align-items: center; gap: 16px; padding: 12px 16px; border-top: {{{{ p.border }}}}">
<span style="width: 32px; height: 32px; flex-shrink: 0; border-radius: 999px; background: var(--brand-accent); color: var(--text-on-dark); display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 14px">{{{{ p.num }}}}</span>
<span style="display: flex; flex-direction: column; gap: 2px; min-width: 0">
<span style="font-family: var(--font-display); font-style: italic; font-weight: 600; font-size: 14px; color: var(--text-accent)">{{{{ p.brand }}}}</span>
<span style="font-family: var(--font-display); font-weight: 700; font-size: 18px; line-height: 1.25; color: var(--text-brand)">{{{{ p.model }}}}</span>
</span>
</li>
</sc-for>
</ol>
<div style="display: flex; gap: 12px; justify-content: flex-end; flex-wrap: wrap">
{X("Button", 'variant="outline" size="small" on-click="{{ closeModal }}"', "KEEP EDITING")}
{X("Button", 'variant="primary" size="small" on-click="{{ confirm }}"', "{{ confirmLabel }}")}
</div>
</div>
</div>
</sc-if>'''

def toast():
    return f'''<sc-if value="{{{{ toastOpen }}}}" hint-placeholder-val="{{{{ false }}}}">
<div role="status" style="position: fixed; left: 50%; bottom: {{{{ toastBottom }}}}; transform: translateX(-50%); z-index: 45; width: max-content; max-width: calc(100% - 32px); box-sizing: border-box; display: flex; align-items: center; gap: 16px; padding: 12px 12px 12px 20px; border-radius: 10px; background: var(--brand-primary); color: var(--text-on-dark); box-shadow: 0 8px 24px rgba(0,0,0,0.20)">
<span style="width: 32px; height: 32px; flex-shrink: 0; border-radius: 999px; background: var(--brand-accent); display: flex; align-items: center; justify-content: center">{check(16)}</span>
<span style="font-size: 16px; line-height: 1.4; text-wrap: pretty">{{{{ toastText }}}}</span>
<sc-if value="{{{{ isDesktop }}}}" hint-placeholder-val="{{{{ true }}}}">{X("Button", 'variant="light" size="small" icon-right="{{ true }}" on-click="{{ next }}"', "NEXT")}</sc-if>
<sc-if value="{{{{ isMobile }}}}" hint-placeholder-val="{{{{ false }}}}"><button type="button" aria-label="Next category" onClick="{{{{ next }}}}" style="all: unset; cursor: pointer; box-sizing: border-box; width: 44px; height: 44px; flex-shrink: 0; border-radius: 8px; background: var(--neutral-white, #fff); color: var(--brand-primary); display: flex; align-items: center; justify-content: center">{X("Icon", 'name="IconArrowRight" size="{{ 20 }}"')}</button></sc-if>
<button type="button" aria-label="Dismiss" onClick="{{{{ closeToast }}}}" style="all: unset; cursor: pointer; width: 44px; height: 44px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: var(--text-on-dark)">{X("Icon", 'name="IconClose" size="{{ 20 }}"')}</button>
</div>
</sc-if>'''

def page(phase):
    multi = phase == 1
    cols = 3
    if phase == 1:
        kicker, title = "Welcome to the", "WatchVote Rubis Awards Edition"
        sub = "The Rubis Awards honour excellence in watchmaking. This year, their 173 nominations go before the collector community first."
        subm = "The Rubis Awards honour excellence in watchmaking. This year, their 173 nominations go before collectors first."
    else:
        kicker, title = "The final round of the", "WatchVote Rubis Awards Edition"
        sub = "The community has chosen five finalists in each category. Cast one vote per category to name the collectors’ choice."
        subm = "Five finalists remain in each category. Cast one vote per category to name the collectors’ choice."
    desktop = f'''<sc-if value="{{{{ isDesktop }}}}" hint-placeholder-val="{{{{ true }}}}">
{hero(False, kicker, title, sub)}
<div style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding: 64px 64px 80px; display: flex; flex-wrap: wrap; gap: 48px; align-items: flex-start">
{SIDEBAR}
<main style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 32px">
{catheader(False)}
{notice(False)}
{grid(False, multi, cols)}
{bar(False, multi)}
{pager(False)}
</main>
</div>
</sc-if>'''
    mobile = f'''<sc-if value="{{{{ isMobile }}}}" hint-placeholder-val="{{{{ false }}}}">
{hero(True, kicker, title, subm)}
<div style="position: relative; display: flex; flex-direction: column; gap: 24px; padding-bottom: 40px">
{mobile_catbar()}
{catheader(True)}
{notice(True)}
{grid(True, multi, 2)}
{bar(True, multi)}
{pager(True)}
</div>
{sheet()}
</sc-if>'''
    body = f'''<div style="position: relative; width: 100%; min-height: 100%; background: var(--bg-whisper); font-family: var(--font-sans); color: var(--text-primary)">
{nav()}
{desktop}
{mobile}
{modal()}
{toast()}
</div>'''
    return body

def js(phase):
    if phase == 1:
        cats = [{"id":c[0],"name":c[1],"auto":len(c[2])<=5,"items":[list(n) for n in c[2]]} for c in CATS]
        seed = '''
    const s = { active: 1, picks: { cal: [0, 2, 8, 4, 13], chrono: [7, 2, 5] }, submitted: { cal: true }, modal: false, toast: null, sheet: false };
    if (demo === 'confirm') { s.picks.chrono = [7, 2, 5, 1, 9]; s.modal = true; }
    if (demo === 'submitted') { s.picks.chrono = [7, 2, 5, 1, 9]; s.submitted.chrono = true; s.toast = 'chrono'; }
    if (demo === 'categories') { s.sheet = true; }
    return s;'''
        labels = dict(LABELM="SELECT", LABEL="SELECT", SELLABEL="SELECTED", PICKED="YOUR PICK")
    else:
        cats = []
        for c in CATS:
            f = FINAL[c[0]]
            cats.append({"id":c[0],"name":c[1],"auto":False,"items":[list(c[2][i]) for i in f[0]]})
        seed = '''
    const s = { active: 2, picks: { cal: [2], chrono: [3], chronometric: [2] }, submitted: { cal: true, chrono: true }, modal: false, toast: null, sheet: false };
    if (demo === 'confirm') { s.modal = true; }
    if (demo === 'submitted') { s.submitted.chronometric = true; s.toast = 'chronometric'; }
    if (demo === 'categories') { s.sheet = true; }
    return s;'''
        labels = dict(LABELM="VOTE", LABEL="VOTE FOR THIS WATCH", SELLABEL="YOUR CHOICE", PICKED="THANKS FOR YOUR VOTE")
    return f'''const CATS = {json.dumps(cats, ensure_ascii=False)};
const LIMIT = {5 if phase == 1 else 1};
const PHASE = {phase};
const NAV = {json.dumps(NAV_ITEMS, ensure_ascii=False)};
{STEPS_JS}
class Component extends DCLogic {{
  seed() {{
    const demo = this.props.demo ?? 'browsing';{seed}
  }}
  S() {{ return Object.assign(this.seed(), this.state || {{}}); }}
  put(p) {{ this.setState(Object.assign({{}}, this.S(), p)); }}
  renderVals() {{
    const self = this;
    const s = this.S();
    const mobile = (this.props.layout ?? 'desktop') === 'mobile';
    const ci = s.active;
    const cat = CATS[ci];
    const picks = s.picks[cat.id] || [];
    const n = picks.length;
    const done = !!s.submitted[cat.id];
    const auto = cat.auto;
    const full = n >= LIMIT;
    const toggle = (i) => {{
      const st = self.S();
      const cur = (st.picks[cat.id] || []).slice();
      const k = cur.indexOf(i);
      if (k >= 0) cur.splice(k, 1);
      else if (LIMIT === 1) cur.splice(0, cur.length, i);
      else if (cur.length < LIMIT) cur.push(i);
      const np = Object.assign({{}}, st.picks); np[cat.id] = cur;
      self.put({{ picks: np }});
    }};
    const items = cat.items.map((w, i) => {{
      const k = picks.indexOf(i), sel = k >= 0, live = !done && !auto;
      return {{
        brand: w[0], model: w[1], alt: w[0] + ' ' + w[1], img: w[2] || '', hasImg: !!w[2], noImg: !w[2],
        selected: sel && live, picked: sel && done, order: String(k + 1), showBtn: live,
        label: sel ? '{labels["SELLABEL"]}' : (mobile ? '{labels["LABELM"]}' : '{labels["LABEL"]}'), variant: sel ? 'primary' : 'dark',
        disabled: live && !sel && full && LIMIT > 1, toggle: () => toggle(i),
        ring: sel && !auto ? 'inset 0 0 0 2px var(--brand-accent)' : 'inset 0 0 0 1px var(--border-subtle)'
      }};
    }});
    const C = 40.84;
    const lab = PHASE === 1 ? {{ done: 'Done', partial: 'In progress', auto: 'All advance', empty: 'Not started' }} : {{ done: 'Voted', partial: 'Selected', auto: '', empty: 'Not voted' }};
    const stat = (kind, frac) => ({{ isDone: kind === 'done', isPartial: kind === 'partial', isAuto: kind === 'auto', isEmpty: kind === 'empty',
      dash: (C * Math.max(frac, 0.12)).toFixed(2) + ' ' + C, statusLabel: lab[kind] }});
    const cats = CATS.map((c, i) => {{
      const sub = !!s.submitted[c.id], cn = (s.picks[c.id] || []).length, act = i === ci;
      const kind = c.auto ? 'auto' : sub ? 'done' : cn ? 'partial' : 'empty';
      const st = stat(kind, cn / LIMIT);
      return Object.assign(st, {{ name: c.name, aria: c.name + ', ' + st.statusLabel + (kind === 'partial' && LIMIT > 1 ? ' (' + cn + ' of 5)' : ''),
        bg: act ? 'var(--bg-secondary)' : 'transparent', weight: act ? 600 : 400,
        go: () => self.put({{ active: i, sheet: false }}) }});
    }});
    const legend = (PHASE === 1 ? [['done', 1], ['partial', 0.6], ['auto', 0]] : [['done', 1], ['partial', 1], ['empty', 0]]).map((k) => stat(k[0], k[1]));
    const completed = CATS.filter((c) => c.auto || s.submitted[c.id]).length;
    let hint;
    if (PHASE === 1) {{
      hint = auto ? 'All 5 nominees go straight to the final, so there is nothing to pick here.'
        : done ? 'Your picks are in. Thank you.'
        : n === 0 ? 'Pick the 5 watches that deserve a place in the final.'
        : full ? 'Limit reached. Deselect a watch to swap it.'
        : 'Pick ' + (LIMIT - n) + ' more to submit.';
    }} else {{
      hint = done ? 'Your vote is in. Thank you.' : n === 0 ? 'Choose the one watch you believe should win.' : 'Confirm to lock in your vote.';
    }}
    const chosen = n ? cat.items[picks[0]] : null;
    const tcat = s.toast ? CATS.find((c) => c.id === s.toast) : null;
    const nextI = (ci + 1) % CATS.length;
    return {{
      isDesktop: !mobile, isMobile: mobile, navItems: NAV,
      steps: makeSteps(PHASE),
      cats, legend, items, progressLabel: completed + ' of 12 categories',
      progressPct: Math.round((completed / 12) * 100) + '%',
      catNum: String(ci + 1), catName: cat.name, catCounter: 'Category ' + (ci + 1) + ' of 12',
      catMeta: cat.items.length + (PHASE === 1 ? ' nominees' : ' finalists') + ' · ' + hint,
      showNotice: done || auto,
      noticeText: auto ? 'This category has exactly 5 nominees, so all of them advance to the final vote.'
        : PHASE === 1 ? 'Your ' + n + ' picks for ' + cat.name + ' are in. Thank you for voting.'
        : 'Your vote for ' + cat.name + ' is in. Winners are announced on February 7, 2027.',
      pickedLabel: '{labels["PICKED"]}',
      showBar: !done && !auto,
      barTitle: PHASE === 1 ? n + ' of 5 selected' : (chosen ? chosen[0] + ' ' + chosen[1] : 'No watch selected yet'),
      barHint: PHASE === 1 ? (full ? 'Ready to submit.' : (LIMIT - n) + ' more to go. Pick exactly 5 to submit.') : (chosen ? 'Your choice for ' + cat.name : 'Select one of the five finalists.'),
      cantSubmit: PHASE === 1 ? n < LIMIT : n === 0,
      submitLabel: PHASE === 1 ? 'SUBMIT MY PICKS' : 'CONFIRM MY VOTE',
      submitShort: PHASE === 1 ? 'SUBMIT' : 'CONFIRM',
      openModal: () => self.put({{ modal: true }}),
      closeModal: () => self.put({{ modal: false }}),
      confirm: () => {{
        const st = self.S(); const sb = Object.assign({{}}, st.submitted); sb[cat.id] = true;
        const allDone = CATS.every((c) => c.auto || sb[c.id]);
        self.put({{ modal: false, submitted: sb, toast: allDone ? null : cat.id }});
        // Every category voted: the published prototype moves on to the closing screen.
        if (allDone && typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('watchvote:navigate', {{ detail: {{ screen: PHASE === 1 ? 'nominations-complete' : 'final-vote-closed' }} }}));
      }},
      modalOpen: !!s.modal && n > 0,
      modalTitle: PHASE === 1 ? 'Submit your ' + n + (n === 1 ? ' pick?' : ' picks?') : 'Confirm your vote?',
      modalBody: PHASE === 1 ? 'These are your picks for ' + cat.name + '. Once submitted, they can’t be changed.' : 'This is your vote for ' + cat.name + '. Once confirmed, it can’t be changed.',
      confirmLabel: PHASE === 1 ? 'SUBMIT PICKS' : 'CONFIRM VOTE',
      pickList: picks.map((i, k) => ({{ num: String(k + 1), brand: cat.items[i][0], model: cat.items[i][1], border: k ? '1px solid var(--border-subtle)' : 'none' }})),
      modalAlign: mobile ? 'flex-end' : 'center', modalPad: mobile ? '0' : '24px',
      modalRadius: mobile ? '16px 16px 0 0' : '16px', modalInner: mobile ? '24px 16px 32px' : '40px',
      toastOpen: !!tcat,
      toastText: tcat ? (PHASE === 1 ? 'Your picks for ' + tcat.name + ' are in.' : 'Your vote for ' + tcat.name + ' is in.') : '',
      toastBottom: mobile ? '16px' : '32px',
      closeToast: () => self.put({{ toast: null }}),
      hasPrev: ci > 0, noPrev: ci === 0,
      prev: () => self.put({{ active: Math.max(0, ci - 1), toast: null }}),
      next: () => self.put({{ active: nextI, toast: null }}),
      sheetOpen: mobile && !!s.sheet,
      openSheet: () => self.put({{ sheet: true }}),
      closeSheet: () => self.put({{ sheet: false }})
    }};
  }}
}}'''

PROPS = lambda w, h: {
  "layout": {"editor":"enum","options":["desktop","mobile"],"default":"desktop"},
  "demo": {"editor":"enum","options":["browsing","confirm","submitted","categories"],"default":"browsing"},
  "$preview": {"width": w, "height": h}}

def build(phase, fname, title, h):
    return head(title) + page(phase) + tail(PROPS(1440, h), js(phase))
