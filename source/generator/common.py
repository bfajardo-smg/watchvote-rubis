import json
NS = "WatchVoteDesignSystem_c234e6"
LOGOS = "/project/ds/watchvote/assets/logos"
# The canvas serves uploads by id, so each Logo gets the uploaded file plus a "#" (the file name the component appends lands in the URL fragment).
LOGO_SLOGAN = "/_blob/f302b050594fa27a2043ed5a4882abd9#"
LOGO_PLAIN = "/_blob/d77a55b14c6c92c92d1063c89e3d9c1c#"
LOGO_MARK = "/_blob/a684e5ac032e848a846ce7e659f3840a#"

def X(comp, attrs="", children=""):
    return f'<x-import component-from-global-scope="{NS}.{comp}" {attrs}>{children}</x-import>'

def head(title):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
<link rel="stylesheet" href="ds/watchvote/styles.css">
<link rel="stylesheet" href="ds/watchvote/tokens/fonts.css">
<link rel="stylesheet" href="ds/watchvote/tokens/fig-tokens.css">
<link rel="stylesheet" href="ds/watchvote/tokens/typography.css">
<link rel="stylesheet" href="ds/watchvote/tokens/spacing.css">
<script src="ds/watchvote/_ds_bundle.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>
body{{margin:0}}
</style>
</helmet>
'''

def tail(props, js):
    p = json.dumps(props, ensure_ascii=False).replace("&", "&amp;").replace("'", "&#39;")
    return f'''
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{p}'>
{js}
</script>
</body>
</html>
'''

CHECK = '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
def check(s=16): return CHECK.format(s=s)

NAV_ITEMS = [{"label":"About Us"},{"label":"Vote"},{"label":"Rubis Awards Edition","active":True},{"label":"Past Winners"},{"label":"Blog","dropdown":True},{"label":"Collector’s Choice Awards"}]

def nav(mobile_hole=True):
    return f'''<sc-if value="{{{{ isDesktop }}}}" hint-placeholder-val="{{{{ true }}}}">
{X("NavigationDesktop", f'items="{{{{ navItems }}}}" logo-base-path="{LOGO_SLOGAN}" style="width: 100%"')}
</sc-if>
<sc-if value="{{{{ isMobile }}}}" hint-placeholder-val="{{{{ false }}}}">
{X("NavigationMobile", f'items="{{{{ navItems }}}}" logo-base-path="{LOGO_PLAIN}" style="width: 100%"')}
</sc-if>'''

FOOTER = X("Footer", f'logo-base-path="{LOGO_SLOGAN}" style="width: 100%"')

# shared stepper: expects `steps` in renderVals
def stepper(mobile):
    if not mobile:
        return '''<ol aria-label="Voting phases" style="list-style: none; margin: 16px 0 0; padding: 0; display: flex; align-items: center; justify-content: center; gap: 24px; flex-wrap: wrap">
<sc-for list="{{ steps }}" as="st" hint-placeholder-count="3">
<li style="display: flex; align-items: center; gap: 24px">
<sc-if value="{{ st.notFirst }}" hint-placeholder-val="{{ false }}"><span aria-hidden="true" style="display: block; width: 48px; height: 1px; background: var(--neutral-400)"></span></sc-if>
<div style="display: flex; align-items: center; gap: 12px; text-align: left">
<span style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 999px; display: flex; align-items: center; justify-content: center; background: {{ st.bg }}; color: {{ st.fg }}; box-shadow: {{ st.ring }}; font-weight: 600; font-size: 16px">
<sc-if value="{{ st.isDone }}" hint-placeholder-val="{{ false }}">''' + check(18) + '''</sc-if>
<sc-if value="{{ st.notDone }}" hint-placeholder-val="{{ true }}">{{ st.n }}</sc-if>
</span>
<span style="display: flex; flex-direction: column; gap: 4px">
<span style="font-weight: 600; font-size: 16px; line-height: 1.2; color: {{ st.titleColor }}">{{ st.title }}</span>
<span style="font-size: 14px; line-height: 1.3; color: var(--text-secondary)">{{ st.desc }}</span>
</span>
</div>
</li>
</sc-for>
</ol>'''
    return '''<ol aria-label="Voting phases" style="list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; width: 100%">
<sc-for list="{{ steps }}" as="st" hint-placeholder-count="3">
<li style="display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center">
<span style="width: 32px; height: 32px; border-radius: 999px; display: flex; align-items: center; justify-content: center; background: {{ st.bg }}; color: {{ st.fg }}; box-shadow: {{ st.ring }}; font-weight: 600; font-size: 14px">
<sc-if value="{{ st.isDone }}" hint-placeholder-val="{{ false }}">''' + check(16) + '''</sc-if>
<sc-if value="{{ st.notDone }}" hint-placeholder-val="{{ true }}">{{ st.n }}</sc-if>
</span>
<span style="font-weight: 600; font-size: 14px; line-height: 1.25; color: {{ st.titleColor }}">{{ st.short }}</span>
</li>
</sc-for>
</ol>'''

STEPS_JS = '''
function makeSteps(current) {
  const defs = [
    { n: '1', title: 'Phase 1 · Nominations', short: 'Nominations', desc: 'Pick 5 per category' },
    { n: '2', title: 'Phase 2 · Final vote', short: 'Final vote', desc: 'Opens Jan 11, 2027' },
    { n: '3', title: 'Winners', short: 'Winners', desc: 'Announced Feb 7, 2027' }
  ];
  return defs.map((d, i) => {
    const step = i + 1;
    const done = step < current, active = step === current;
    return Object.assign({}, d, {
      notFirst: i > 0, isDone: done, notDone: !done,
      bg: done ? 'var(--brand-accent)' : active ? 'var(--brand-primary)' : 'transparent',
      fg: (done || active) ? 'var(--text-on-dark)' : 'var(--text-secondary)',
      ring: (done || active) ? 'none' : 'inset 0 0 0 1px var(--neutral-400)',
      titleColor: (done || active) ? 'var(--text-brand)' : 'var(--text-secondary)'
    });
  });
}
'''

def hero(mobile, kicker, title, sub):
    if not mobile:
        return f'''<section style="position: relative; overflow: hidden; background: var(--bg-secondary); padding: 64px 24px">
<img src="/_blob/4e84e0d9866c0ce0bd751b030da5e159" alt="" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; display: block">
<div style="position: relative; display: flex; flex-direction: column; align-items: center; gap: 16px; text-align: center">
<p style="margin: 0; font-family: var(--font-sans); font-weight: 500; font-size: 16px; line-height: 1.25; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-accent)">{kicker}</p>
<h1 style="margin: 0; font-family: var(--font-display); font-weight: 700; font-size: 56px; line-height: 1; color: var(--text-brand); text-wrap: balance">{title}</h1>
<p style="margin: 8px 0 0; max-width: 720px; font-size: 18px; line-height: 1.5; color: var(--text-secondary); text-wrap: balance">{sub}</p>
{stepper(False)}
</div>
</section>'''
    return f'''<section style="position: relative; overflow: hidden; background: var(--bg-secondary); padding: 40px 16px 32px">
<img src="/_blob/4e84e0d9866c0ce0bd751b030da5e159" alt="" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; display: block">
<div style="position: relative; display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center">
<p style="margin: 0; font-family: var(--font-sans); font-weight: 500; font-size: 14px; line-height: 1.25; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-accent)">{kicker}</p>
<h1 style="margin: 0; font-family: var(--font-display); font-weight: 700; font-size: 40px; line-height: 1.05; color: var(--text-brand); text-wrap: balance">{title}</h1>
<p style="margin: 4px 0 8px; font-size: 16px; line-height: 1.5; color: var(--text-secondary); text-wrap: balance">{sub}</p>
{stepper(True)}
</div>
</section>'''
