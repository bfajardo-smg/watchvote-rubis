# WatchVote · Rubis Awards Edition

The WatchVote voting experience for the Rubis Awards 2026–2027: Phase 1 (5 nominations per category), Phase 2 (one final vote among 5 finalists), the states between them, the Winners page (WatchVote vs. the jury) and the Vote Card. Desktop and mobile.

## Publish on GitHub Pages

1. Unzip the file and upload the **contents** of `watchvote-rubis-awards` to the repository, so `docs/`, `index.html` and `README.md` sit at its top level.
2. In the repository, go to **Settings › Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/docs` (or `/ (root)`, which forwards to `docs/`), and save.
4. After a minute or two the site is live at `https://<user>.github.io/<repository>/`. The Actions tab shows the progress.

The site opens on Phase 1. A floating bar in the bottom left corner switches between screens and between desktop and mobile; the × folds it into a small button. On a phone the bar starts folded and the screens use the mobile layout. The address keeps the current view (`?screen=winners&device=mobile`), so a copied link opens that same screen.

## Folders

- `docs/`: the website that GitHub Pages serves. Static files only, no build step.
  - `index.html`: the viewer, with the floating screen and device bar.
  - `js/viewer.js`: the bar's behaviour.
  - `js/dc-lite.js`: a small renderer that draws the screens from their templates.
  - `js/components.js`: the screens' templates and logic.
  - `ds/watchvote/`: the WatchVote design system (tokens, styles and React components).
  - `vendor/`: React 18 (MIT license).
  - `assets/`: hero background, Rubis Awards logo and isotypes.
- `design/`: the original Claude Design canvas files (`*.dc.html`, `canvas.json`). Kept for reference; they open in the canvas, not in a browser.
- `source/generator/`: the Python scripts that write the `design/` files.
- `source/site/`: the script that turns those files into `docs/`, and the renderer's source.

## Notes

- Fonts (Cormorant Garamond and Jost) load from Google Fonts.
- The screens are interactive in the browser: selecting watches, submitting, moving between categories, the mobile category picker. When every category is voted, Phase 1 moves on to Nominations complete and Phase 2 to Final vote closed. Nothing is saved: reloading the page starts over.
- The nominees come from the official Rubis Awards list. The finalists and winners are sample data, not real results.
- Dates: final vote opens January 11, 2027. Winners announced February 7, 2027.
