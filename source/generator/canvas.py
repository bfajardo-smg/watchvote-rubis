import json, datetime
ROOT = "/mnt/user-data/outputs/artifacts/23bcf409-5a13-4d38-947b-acb2b88c06c7/project"
now = datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ")
B = {}
def b(p, x, y, w, h, t, inter=False):
    B[p] = {"x":x,"y":y,"w":w,"h":h,"title":t,"expand":"fill"}
    if inter: B[p]["is_interactive"] = True
# desktop row
b("Main.dc.html", 0, 0, 1440, 3090, "1 · Phase 1 · Nominations", True)
b("Phase1-Confirm.dc.html", 1520, 0, 1440, 1024, "1a · Phase 1 · Confirm picks", True)
b("Phase1-Submitted.dc.html", 1520, 1144, 1440, 1024, "1b · Phase 1 · Picks submitted", True)
b("Interlude.dc.html", 3040, 0, 1440, 1120, "2 · Phase 1 · Nominations complete")
b("Interlude-Final.dc.html", 3040, 1240, 1440, 1230, "4 · After final vote · Voting closed")
b("Phase2.dc.html", 4560, 0, 1440, 2100, "3 · Phase 2 · Final vote", True)
b("Winners.dc.html", 6080, 0, 1440, 4640, "5 · Winners · WatchVote vs Rubis Awards jury")
MY = 5100
b("VoteCard.dc.html", 7600, 0, 1080, 1920, "4a · Vote card download · 1080×1920")
b("Phase1-Mobile.dc.html", 0, MY, 390, 2660, "1 · Phase 1 · Mobile", True)
b("Phase1-Confirm-Mobile.dc.html", 470, MY, 390, 844, "1a · Confirm · Mobile", True)
b("Phase1-Categories-Mobile.dc.html", 940, MY, 390, 844, "1c · Category picker · Mobile", True)
b("Interlude-Mobile.dc.html", 3040, MY, 390, 970, "2 · Between phases · Mobile")
b("Phase2-Mobile.dc.html", 4560, MY, 390, 1830, "3 · Phase 2 · Mobile", True)
b("Winners-Mobile.dc.html", 6080, MY, 390, 5470, "5 · Winners · Mobile", True)
B["VoteCard.dc.html"].pop("expand", None)
notes = {
 "tDesk": {"x":0,"y":-320,"text":"Rubis Awards · Desktop","kind":"title1","maxW":8680},
 "tMob": {"x":0,"y":MY-320,"text":"Rubis Awards · Mobile","kind":"title1","maxW":8680},
 "n1": {"x":-560,"y":0,"w":440,"fill":"orange","size":"m","text":"Watch photos: square 1:1, white background, JPG or WebP. Each watch accepts an image URL in its data (third value after brand and model); without one, the card shows the watch placeholder."},
 "n2": {"x":-560,"y":680,"w":440,"fill":"blue","size":"m","text":"Sample content: Phase 2 finalists and both sets of winners are examples picked from the real nominee list. Final vote opens January 11, 2027. Winners are announced February 7, 2027. The Phase 1 closing date is still open."},
 "n3": {"x":-560,"y":1360,"w":440,"fill":"green","size":"m","text":"Excellence at Scale has only 5 nominees, so it skips Phase 1: all 5 advance automatically. Chronometric Innovation has 6, so collectors drop just one."},
}
c = {"v":3,"createdOnFiles":{"v":1,"at":now},"title":"WatchVote · Rubis Awards","launch":{"view":"canvas"},"pages":[],
     "boards":B,"order":list(B.keys()),"notes":notes,
     "designSystems":[{"title":"WatchVote Design System","namespace":"watchvote","artifact":"https://claude.ai/code/artifact/10e63d4e-d12e-4506-a186-499d0c01fe1d","version":"1794320200-9312","copiedAt":now}]}
open(ROOT+"/canvas.json","w").write(json.dumps(c, ensure_ascii=False, indent=1))
