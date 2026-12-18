import os, json, datetime
from voting import build
from votecard import build_votecard
from others import build_interlude, build_winners, wrapper
ROOT = "/mnt/user-data/outputs/artifacts/23bcf409-5a13-4d38-947b-acb2b88c06c7/project"
os.makedirs(ROOT, exist_ok=True)
files = {
 "VoteCard.dc.html": build_votecard(),
 "Main.dc.html": build(1, "Main", "Rubis Awards · Phase 1 nominations", 3090),
 "Phase2.dc.html": build(2, "Phase2", "Rubis Awards · Phase 2 final vote", 2100),
 "Interlude.dc.html": build_interlude(),
 "Winners.dc.html": build_winners(),
 "Phase1-Confirm.dc.html": wrapper("Phase 1 · Confirm picks", "Main", 'demo="confirm"', 1440, 1024),
 "Phase1-Submitted.dc.html": wrapper("Phase 1 · Picks submitted", "Main", 'demo="submitted"', 1440, 1024),
 "Phase1-Mobile.dc.html": wrapper("Phase 1 · Mobile", "Main", 'layout="mobile"', 390, 2660),
 "Phase1-Confirm-Mobile.dc.html": wrapper("Phase 1 · Confirm · Mobile", "Main", 'layout="mobile" demo="confirm"', 390, 844),
 "Phase1-Categories-Mobile.dc.html": wrapper("Phase 1 · Categories · Mobile", "Main", 'layout="mobile" demo="categories"', 390, 844),
 "Interlude-Mobile.dc.html": wrapper("Between phases · Mobile", "Interlude", 'layout="mobile"', 390, 970),
 "Interlude-Final.dc.html": wrapper("Final vote closed", "Interlude", 'stage="phase2-closed"', 1440, 1230),
 "Phase2-Mobile.dc.html": wrapper("Phase 2 · Mobile", "Phase2", 'layout="mobile"', 390, 1830),
 "Winners-Mobile.dc.html": wrapper("Winners · Mobile", "Winners", 'layout="mobile"', 390, 5470),
}
for k, v in files.items():
    open(os.path.join(ROOT, k), "w").write(v)
print({k: len(v) for k, v in files.items()})
