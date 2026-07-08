# FlashFinance — App Files (Read Me First)

This folder is your full **installable web app (PWA)**. Once it's online at a link, students open it on any phone and tap **"Add to Home Screen"** to use it like a real app — with its own icon, fullscreen, working offline.

## What's in this folder (keep all files together)
- `index.html` — the app itself
- **`cards.csv`** — **all your flashcard content. Edit this to update the app.**
- `manifest.webmanifest` — tells phones the app's name, icon, and colors
- `sw.js` — makes the app work offline after first visit
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — the app icons

Keep every file in the same folder and upload them together.

---

## ✏️ Editing the flashcards (the important part)

All content now lives in **`cards.csv`** — open it in Excel, Google Sheets, or Numbers. It has five columns:

| Column | What it means |
|---|---|
| **Term** | The word or phrase (front of the card) |
| **Definition** | The meaning (back of the card) |
| **Example** | The "Example:" note shown under the definition (optional — leave blank if none) |
| **Topic** | Which section the card belongs to (see the four names below — must match exactly) |
| **Supplemental** | `yes` if it's an extra term beyond the curriculum, otherwise `no` |

**The four Topic names (copy exactly):**
- `Earning, Income & Business`
- `Saving & Investing`
- `Banking, Credit & Debt`
- `Budgeting, Spending & Insurance`

**To add a card:** add a new row and fill in the five columns.
**To edit a card:** change the text in that row.
**To remove a card:** delete the row.

Save the file as **CSV** (keep the name `cards.csv`), re-upload it, and the app updates automatically — no code changes needed. The card counts in the app adjust on their own.

> Tip: if you use Excel or Google Sheets, use "Save As / Download → CSV." Keep the header row (Term, Definition, Example, Topic, Supplemental) exactly as it is.

**Note:** the app only reads `cards.csv` when it's opened from a web link (hosted). If someone opens `index.html` as a loose file with no internet, it falls back to a built-in copy of the cards, so it still works — it just won't pick up your latest CSV edits until it's hosted again.

---

## Putting it online with GitHub Pages (free)

1. Create a free account at **github.com**.
2. Click **New repository**, give it a name (e.g. `finance-park`), set it to **Public**, and create it.
3. On the repo page, click **Add file → Upload files**, and drag in **all the files from this folder** (including `cards.csv`).
4. Click **Commit changes**.
5. Go to **Settings → Pages**. Under "Build and deployment," set **Source: Deploy from a branch**, pick the **main** branch and **/(root)** folder, and Save.
6. Wait a minute, then refresh — GitHub shows a link like `https://yourname.github.io/finance-park/`. That's your live app.

**To update content later:** edit `cards.csv` on your computer, then in the repo click **Add file → Upload files**, upload the new `cards.csv` (it replaces the old one), and commit. The live app updates within a minute or two.

*(Alternative: Netlify Drop at app.netlify.com/drop — drag the whole folder in for an instant link, no account needed. Same idea.)*

---

## How students install it (once it's online)

Send them the link, then:

**iPhone / iPad (use Safari):** open the link → tap **Share** (box with up-arrow) → **Add to Home Screen** → Add.

**Android (Chrome):** open the link → tap **⋮** menu → **Add to Home screen** / **Install app**.

On desktop Chrome/Edge, an **Install** button also appears in the app's top bar.

---

## Good to know
- **Progress saves per device** (each student's mastery and streak live on their own phone; it doesn't transfer between devices — that's a future feature).
- **Works offline** after first open.
- **No cost, no App Store needed** for this pilot.

## Test checklist before sharing with students
1. Open your link on a phone — icons and text all show?
2. Flip a card, rate it 1–5.
3. Try Match and Quiz tabs.
4. Add to home screen, open from the icon — fullscreen?
5. Close and reopen — progress still there?
6. Edit one card in `cards.csv`, re-upload, refresh — does the change show?

If those pass, it's ready for the pilot.
