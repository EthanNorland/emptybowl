# HANDOFF: Empty Bowl (Food Insecurity)

**Empty Bowl Repo:** `/Users/ethannorland/emptybowl` (`main`, synced with `origin/main` — prior build commit `027552b`, updated by this handoff)  
**Portfolio Repo:** `/Users/ethannorland/EthanNorland.github.io` (`main` @ `674453b`, synced with `origin/main`)  
**Updated:** 2026-12-07 09:02 EST  
**Live Deployments:**  
- Empty Bowl: `https://ethannorland.github.io/emptybowl/`  
- Portfolio: `https://ethannorland.github.io/`  
**Status:** Complete 5-page educational site + standalone 10-question quizzes + Service Worker (`f00000-091`, commit 91) + shared `update-manager.js` live updater across all 5 main pages, verified across 40 page × viewport combinations (`1440×900` desktop, `768×1024` & `1024×768` tablets, `390×844` & `360×800` phones) in headless Chrome device & touch emulation with zero overflow, zero broken images, and zero console/JS/HTTP errors. Includes compact `header.jpg` banner, full 2D cartoon artwork, anonymous Personal Stories silhouettes, vertical Elastic Budget Squeeze simulator, `Open_Up_Our_Doors.mp3` background audio with header toggle on `howyoucanhelp.html`, alphabetized Credit & Inspiration section inside About on every page, and bidirectional linking between Empty Bowl (`#nav-brand`) and Ethan Norland's portfolio page.

---

## Immediate Priority / Optional Follow-Ups

1. **Cross-Browser / Real Device Spot-Check (Live GitHub Pages):**
   - Check `https://ethannorland.github.io/` and `https://ethannorland.github.io/emptybowl/` in physical Safari (iOS/macOS) and Firefox — headless Chrome passed 40/40 viewport & touch-emulated checks, while Firefox and iOS Simulator (`simctl`) were unavailable locally.
2. **Cache / Build Version Alignment:**
   - Bump `VERSION` in [`sw.js`](sw.js#L3) (currently `"f00000-091"`) alongside `#versionChip`, `#aboutBuildLine`, and page build metadata whenever deploying new updates; [`update-manager.js`](update-manager.js) handles waiting SW activation, cache-bypassing checks, clean banner dismissal, and 1-click update reload across all 5 main pages.
3. **Optional Cleanup:**
   - Gitignored local review tooling ([`tools/markup-server.py`](tools/markup-server.py) on port `8765`, started in background task `task-1508`, plus `tools/markup-inject.js`) remains available locally for future copy/markup passes.

---

## Recent Changes (Since `310290d` Handoff)

- **Cross-Viewport Verification & Responsive Fixes (`c91b5cb` + Portfolio `674453b`):**
  - Ran a 40-check headless Chrome CDP verification suite across all 7 Empty Bowl pages + Portfolio `index.html` (`1440×900`, `768×1024`, `1024×768`, `390×844`, `360×800`) testing layout overflow, images, audio/video elements, HTTP/console/JS errors, Help/About dialogs, spectrum tabs, demographic cards, vertical budget simulator, journal textarea, and checklist/music controls.
  - Fixed a `3px` mobile (`360px`) horizontal overflow in [`howyoucanhelp.html`](howyoucanhelp.html) by switching `.locators-grid` to `minmax(0, 1fr)`, adding `min-width: 0` on locator panels, and allowing `.rep-external-link-btn` to wrap cleanly (`c91b5cb`).
  - Fixed tablet (`768px`) and phone (`390px`, `360px`) overflows and clipped header `Contact`/footer links on `/Users/ethannorland/EthanNorland.github.io/index.html` via `width: min(800px, 100vw)` on `.hero-glow`, `flex-wrap: wrap` on `.footer-links`, and `@media (max-width: 600px)` wrapping for `.header-nav`/`.nav-links` (`674453b`).

- **Cross-Site Linking Between Empty Bowl & Portfolio (`3e998a4` + Portfolio `1570ede`):**
  - Updated `#nav-brand` (`class="brand-group"`) across all 7 HTML pages ([`index.html`](index.html), [`whofaceshunger.html`](whofaceshunger.html), [`causesoffoodinsecurity.html`](causesoffoodinsecurity.html), [`personalstories.html`](personalstories.html), [`howyoucanhelp.html`](howyoucanhelp.html), [`quiz.html`](quiz.html), [`10 question quiz.html`](10%20question%20quiz.html)) from `./` to `https://ethannorland.github.io/` (`title="Visit Ethan Norland's portfolio website"`). Kept the `Empty Bowl` nav pill (`btn-nav-home`) pointing to `./`.
  - Updated `/Users/ethannorland/EthanNorland.github.io/index.html` with a hero `🥣 Empty Bowl →` button, full `#emptybowl` Featured Works card + live screenshot (`reference/emptybowl_preview.png`) + 3 highlight cards + quiz/source links, and a footer `Empty Bowl` link.
- **About Dialog — Credit & Inspiration (`e5b215db`, `e86fa50`, `ad0a9bc`):**
  - Added an alphabetized **Credit and Inspiration** section with descriptions and website links across all 7 HTML pages: **Antigravity**, **ChatGPT**, **Feeding America**, **GitHub**, **Google Gemini**, **Google Notebook**, **Phillip Renato** (`"Artist, designer, and professor that provided guidance."`), **Suno**, and **ushunger.org**.
- **Copy & Markup Edits (`72f67af`, `1182b5c`, `623b444`, `3a270d7`, `e402000`, `adb2153`):**
  - Applied markup edits to `index.html` hero/hub copy, `causesoffoodinsecurity.html` ("Work Hours Reduced"), `howyoucanhelp.html` heading + Choice-Based Volunteering + Smart Donor Guide, `personalstories.html`, and `whofaceshunger.html` college student barrier text.
- **`howyoucanhelp.html` Music & Icon Cleanup (`67390c4`, `ebea2dc`, `0ca1b5d`, `145c770`):**
  - Added [`Open_Up_Our_Doors.mp3`](Open_Up_Our_Doors.mp3) background music playback with autoplay unlock and a header `Turn Off Music` toggle (`0ca1b5d`), stripped decorative speaker/pin/building icons (`145c770`), and switched [`sw.js`](sw.js) HTML handling to network-first with `VERSION = "f00000-002"`.
- **Visual, Portrait & Simulator Refinements (`bd24fdf` → `85e02cd`):**
  - Completed all 4 `howyoucanhelp.html` 2D cartoons ([`advocating for policy change.jpeg`](advocating%20for%20policy%20change.jpeg) + updated [`stocking mutual adie fridge.jpeg`](stocking%20mutual%20adie%20fridge.jpeg), `bd24fdf`).
  - Added [`websitevideo.mp4`](websitevideo.mp4) + [`websitevideo-poster.jpg`](websitevideo-poster.jpg) below the High Food Security card on `index.html` and removed the older `7:16 Food Security Video` asset (`21c1468`, `fe8aca1`, `59df7fb`).
  - Converted Personal Stories portraits ([`Maya.jpeg`](Maya.jpeg), [`Marcus.jpeg`](Marcus.jpeg), [`Evelyn.jpeg`](Evelyn.jpeg)) to anonymous 2D silhouette portraits and refined Evelyn's hairstyle (`ddb9abb`, `85e02cd`).
  - Converted Elastic Budget Squeeze on `causesoffoodinsecurity.html` to a vertical layout and vertical bars (`7fd4a23`).
  - Connected active selector tabs/buttons directly into detail panels on `whofaceshunger.html` (`90985bb`) and `index.html` (`f458fd6`).
  - Added compact 2D cartoon top welcome banner ([`header.jpg`](header.jpg)) on `index.html` (`41b7db7`, `4aad0fc`, `1d8972a`), replaced monospace font stack (`--mono`) with `Verdana` sitewide (`5349cb4`), and simplified mobile quiz modal chrome (`5e77431`, `bab3c1e`).

---

## Current Architecture & Working Features

- **Site Navigation (all 7 HTML pages):**
  - Brand logo (`#nav-brand`): links to Ethan Norland's portfolio (`https://ethannorland.github.io/`).
  - Page nav links: `Empty Bowl` (`./`), `Who Faces Hunger` (`whofaceshunger.html`), `Causes of Food Insecurity` (`causesoffoodinsecurity.html`), `Personal Stories` (`personalstories.html`), `How You Can Help` (`howyoucanhelp.html`).
  - Header utilities: `Quiz 📝` / `Open Quiz`, `Help (?)`, `About` (plus `Turn Off Music` on `howyoucanhelp.html`).
- **Interactive Modules:**
  - **10-Question Harvest Bowl Quiz:** Integrated modal in `index.html` and standalone pages ([`quiz.html`](quiz.html), [`10 question quiz.html`](10%20question%20quiz.html); [`Food_Insecurity_Quiz.html`](Food_Insecurity_Quiz.html) redirects to `quiz.html`). Persists state via `localStorage` (`emptybowl_quiz10_state`).
  - **`index.html`:** Compact `header.jpg` banner, `.hero-split` with [`girl dreaming of food.jpeg`](girl%20dreaming%20of%20food.jpeg), connected 4-tier food security spectrum, [`websitevideo.mp4`](websitevideo.mp4), and navigation hub cards.
  - **`whofaceshunger.html`:** 5 interactive connected demographic cards (`College & University students.jpeg`, `families with children.jpeg`, `low-wage workers.jpeg`, `Seniors & fixed incomes.jpeg`, `rural populations.jpeg`).
  - **`causesoffoodinsecurity.html`:** Click-to-enlarge [`Root_Causes_of_Food_Insecurity3.png`](Root_Causes_of_Food_Insecurity3.png), vertical Elastic Budget Squeeze simulator, and 4 structural cause cards.
  - **`personalstories.html`:** 2×2 grid pairing anonymous silhouette portraits ([`Maya.jpeg`](Maya.jpeg), [`Marcus.jpeg`](Marcus.jpeg), [`Evelyn.jpeg`](Evelyn.jpeg)) and narratives with the persistent Personal Reflections & Notes journal.
  - **`howyoucanhelp.html`:** 4 2D cartoon Action Pillar cards, ZIP/location Pantry Finder & Plural Policy Legislator Finder, 7-item checklist, clipboard PNG/SVG exporter ([`action-plan-clipboard.png`](action-plan-clipboard.png), [`action-plan-clipboard.svg`](action-plan-clipboard.svg)), and `Open_Up_Our_Doors.mp3` audio controller.

---

## Operational Notes & Rules Learned

1. **Navigation distinction:** `#nav-brand` (the bowl emblem + `Empty Bowl` brand lockup) routes to `https://ethannorland.github.io/`, while the `.nav-item#btn-nav-home` button stays linked to `./` for in-site navigation. Keep both distinct when editing headers across all 7 HTML files.
2. **About modal parity:** Because each page has inline Help and About markup, any change to **Credit and Inspiration** or `#aboutBuildLine` must be replicated consistently across all 7 HTML pages (`index.html`, `whofaceshunger.html`, `causesoffoodinsecurity.html`, `personalstories.html`, `howyoucanhelp.html`, `quiz.html`, `10 question quiz.html`).
3. **Headless Chrome verification:** Inside the terminal sandbox, Google Chrome fails Seatbelt / profile initialization (`Failed to create a unique user data directory` / GPU sandbox exit code 133). Pass `--user-data-dir=/tmp/...` and run Chrome screenshot checks unsandboxed (`BypassSandbox: true`) when visual verification is needed.
4. **Git pushes to GitHub:** `git push origin main` (SSH) fails DNS resolution inside the sandbox (`ssh: Could not resolve hostname github.com: -65563`); run `git add` / `git commit` sandboxed first, then `git push origin main` alone with `BypassSandbox: true`.
5. **Service Worker (`sw.js`):** Precache includes all 7 HTML pages, `header.jpg`, `Open_Up_Our_Doors.mp3`, all illustrations, and SVG/PNG icons (`websitevideo.mp4` is intentionally omitted from precache). Increment `VERSION` in [`sw.js`](sw.js#L3) whenever deploying asset updates.
