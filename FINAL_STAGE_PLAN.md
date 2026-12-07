# 3aml eh (عامل ايه) — FINAL STAGE PLAN
_Master plan for the next model/teammate. It reviews everything done so far against the ITI workshop rules and lists every missing item, fix and edit needed to reach the final stage._
_Written: 2026-12-07 · Workspace: `d:\ITI\Bussnis WorkShops\School Project`_

---

## 0. How to use this file (read first)
1. Do the phases **in order** (A → G). Tick each `[x]` box as you finish it.
2. **Sources of truth, from highest to lowest priority:**
   1. `rules for outcomes/Workshop Deliverables at a Glance.pdf`: the 12 required deliverables plus the "Before You Submit" checks.
   2. `rules for outcomes/ITI Workshop Presentation.pdf`: the method (3 phases: Problem & Value → Business & Market → GTM & Build), including the **3:00 pitch + 2:00 Q&A** format.
   3. `Final results/` (the team's latest content): `Full_8_Slide_Pitch_Deck_Content_FINAL_v3.doc` (it is HTML inside), `Main_Business_Plan.docx/.pdf`, `MVP_User_Journey_v3.docx`, `1_Page_GTM_Plan_FINAL.docx`, `Financial_Model_EGP150_FINAL.docx`, `Final_Presentation_Outline_FINAL.docx`, `Rehearsal_Evidence_Log_FINAL_v2.doc`.
   4. `results/`: older drafts only. Use them for history, never as the source.
3. **Never edit** `Final results/`, `results/` or `rules for outcomes/`. Put all new documents in a new folder, `Final Stage/`.
4. Keep the tech stack as it is: zero-build HTML/CSS/vanilla JS, classic `<script src>`, works offline over `file://`, self-hosted fonts and icons (`assets/vendor/lucide.min.js`, `assets/vendor/qrcode.js`).
5. **Keep these numbers exactly as they are** (they come from the FINAL docs). Never invent new numbers:
   - Price: EGP 150/student/yr B2B · EGP 0 for parents (MoETE Decree 420)
   - TAM: 3,048,762 kids → EGP 457.31M · SAM (full): 584,017 → EGP 87.60M · SAM (urban): 378,233 → EGP 56.73M · SOM Yr-3: 25,000 kids (100 KGs + 125 nurseries) → EGP 3.75M · SOM + Primary upsell: 50,000 students (50 campuses × 1,000) → EGP 7.50M
   - 24.87% private KG share (2.5× the 9.8% K–12 average) · 54% of private students are in Greater Cairo
   - Unit economics: 83.8% unit CM (EGP 125.76) · 10.4× CM-adjusted LTV:CAC · 4.6-month payback · Yr-3 break-even 21,311 students · Yr-3 EBITDA +EGP 464,000
   - GTM 90 days: 60 schools contacted → 24 demos (40%*) → 8 pilots / 850 kids (33%*) → ≥75% Week-1 install* → ≥510 WAP (≥60% by Week 4) → EGP 93K–127.5K ARR (*assumption)
   - WhatsApp API $0.0135/msg · SMS $0.028–$0.035/msg
   - Ask: warm intros to 3 Greater Cairo principals for the Free First-Term Pilot + advisory/seed support (EGP 1.0M–1.25M buffer) to finish PDPC Sensitive-Data registration
   - MVP demo markers: school code 482910 · 8:00 KYC + PDPL · 8:15 Present → "Safe at School" · 12:45 full meal + 40-min nap · 1:30 4/5 stars + Phonics 3, Drop-Lowest 2.80 → 3.25 Proficient · 2:30 Boarded / 2:55 Arriving in 10 min / Arrived Safely · 5:00 dashboard with 96% attendance, green smiley trend, 4.2/5 cooperation average

---

## 1. Review: where we are now (audit as of 2026-12-07)

### 1.1 What exists
| Area | Location | State |
|---|---|---|
| 8-slide deck, 7:00 & 3:00 | `presentation/index.html`, `css/deck.css`, `js/deck.js` | Complete (`3aml eh / عامل ايه`). Scaling fixed. Bottom control dock: Prev/Next, Mode `7:00 / 3:00 (M)`, `Q&A (A)`, Notes, Overview, Presenter, timer with **Add/Remove** (H), Fullscreen (F), Hide Bar (B). 7:00 budgets `[45,45,50,70,50,55,60,45]` = 420 s; 3:00 budgets `[20,25,25,45,25,25,15]` = 180 s |
| Dual-role MVP | `app/index.html`, `app/js/app.js`, `app/js/i18n.js` (207 AR/EN keys), `app/css/app.css` | Complete (`3aml eh / عامل ايه`). 6-step day (8:00→5:00), side rail with View Modes (Dual / Focus Ms. Salma / Focus Nour), Real vs. Simulated transparency modal + chips, `?demo=short`, Next Step, Auto-Play, AR/EN, Reset |
| Landing page | `index.html` | Updated 3-card hub (Full 7:00 / Workshop 3:00 + Q&A / Dual-Role MVP + 40s Short Demo) with all shortcuts |
| Business docs | `Final results/*` & `Final Stage/*` | `Final results/` preserved untouched; full 12-deliverable pack + DOCX, 3-min script, Real vs. Simulated, compliance & rehearsal logs, and 13-page PDF backup created in `Final Stage/` |
| Images | `assets/img/*` | Nour, Youssef, Salma, Mona, Ahmed, Sara, Hoda, `nour_bus_815.jpg` |

### 1.2 Gap matrix: the 12 workshop deliverables vs what we have
| # | Required deliverable (Workshop Deliverables at a Glance) | Status | Closed in |
|---|---|---|---|
| 1.1 | Problem statement & persona + 5 Whys | Closed | `Workshop_Deliverables_Pack.md` (§1.1), Slide 2 & `A3` |
| 1.2 | Existing solutions (Direct / Indirect / As-is) + SWOT of WhatsApp groups | Closed | `Workshop_Deliverables_Pack.md` (§1.2) & `A3` |
| 1.3 | Gap, HMW & selected idea + key assumptions | Closed | `Workshop_Deliverables_Pack.md` (§1.3) & `A3` |
| 1.4 | Value proposition (exact template) | Closed | `Workshop_Deliverables_Pack.md` (§1.4) & `A3` |
| 2.1 | Business Model Canvas (9 blocks) | Closed | `Workshop_Deliverables_Pack.md` (§2.1) & `A2` |
| 2.2 | Market sizing + idea SWOT + "Test: [top risk]" | Closed | `Workshop_Deliverables_Pack.md` (§2.2), Slides 5 & 8 |
| 2.3 | Competitive benchmark grid with 1–5 scores + source & date | Closed | `Workshop_Deliverables_Pack.md` (§2.3) & Slide 6 |
| 2.4 | MoSCoW + MVP sentence | Closed | `Workshop_Deliverables_Pack.md` (§2.4) & Slide 3 |
| 3.1 | GTM plan + 5-stage funnel ("Aware → Interest → Acquire → Activate → Retain") | Closed | `Workshop_Deliverables_Pack.md` (§3.1) & Slide 7 |
| 3.2 | 60-second elevator pitch | Closed | `Workshop_Deliverables_Pack.md` (§3.2) & Slide 1 notes |
| 3.3 | Final deck / MVP + Real vs Simulated | Closed | `app/index.html`, `Real_vs_Simulated.md`, Slide 4 & `A5` |
| 3.4 | **3-minute pitch & Q&A prep** | Closed | `presentation/index.html?mode=3min`, `3_Minute_Pitch_Script.md`, `A1–A5` |
| ✔ | Before You Submit: Consistency, Logic & Honesty labels | Closed | Slides 2–7, `A1–A5`, `Workshop_Deliverables_Pack.md` (§04) |

### 1.3 Deck vs `Full_8_Slide_Pitch_Deck_Content_FINAL_v3.doc` (the content authority)
| Slide | Required fix | Status |
|---|---|---|
| 1 | v3 headline, Nour hero + Arabic Safe-at-School phone mock, 3 v3 KPI pills, 108w script | Applied |
| 2 | 3 stakeholder pains (Parents / Teachers / Owners) + verbatim closing quote | Applied |
| 3 | Rebuilt as 5 equal Must-Have pillar cards; Phase 2/3/Won't strip removed from Slide 3 | Applied |
| 4 | Interactive MVP iframe + milestone chips + Real vs. Simulated strip + `?demo=short` support | Applied |
| 5 | TAM/SAM/SOM + Evidence/Assumption badges & test callout | Applied |
| 6 | Competitor grid + standardized 1–5 scoring table + 3 shields (PDPL, Circular 19, NTRA) | Applied |
| 7 | Unit economics (`83.8%` CM, `10.4×`, `4.6 mo`, `21,311`) + 5-stage funnel (`60→24→8→≥638→≥510`) | Applied |
| 8 | SWOT Pre-Emption + 3-phase roadmap + `EGP 1.0M–1.25M` seed ask + Next 90 Days plan + QR | Applied |

### 1.4 Other issues resolved
- Landing `index.html`: expanded to 3 cards with `M`, `A`, `H`, `B`, `F`, `N`, `O`, `P` shortcuts.
- `README.md`: updated for `3aml eh | عامل ايه`, 3-min mode, Q&A appendix, Real/Simulated, and `Final Stage/`.
- Rehearsal log check: confirmed **0** occurrences of the legacy `P-D-P-I` typo in `Rehearsal_Evidence_Log_FINAL_v2.doc`.
- MVP: Real vs. Simulated modal + simulated badges added on Push banner/toasts, QR scanner, and Live Sync bridge.

---

## 2. Decisions already made
1. **Two pitch formats in one deck:** 7:00 full pitch (default) + 3:00 Workshop Mode (`?mode=3min`, key `M`) with 2:00 Q&A.
2. **Q&A handled via Appendix slides (`A1–A5`)** outside the timed counter, reachable via key `A` or Overview (`O`).
3. **New documents live in `Final Stage/`** (`Final results/`, `results/`, `rules for outcomes/` untouched).
4. **MVP scope strictly locked to the 5 Must-Haves** (Phase 2/3 reserved for Slide 8 & Appendix).
5. **Rebranded everywhere** in editable & generated files to **`3aml eh`** (`عامل ايه`).

---

## 3. Execution plan

### PHASE A — Safety net (10 min)
- [x] A1. Run `git status` and commit pre-final-stage snapshot locally (`08959db`). **Don't push yet.**
- [x] A2. Create the folder `Final Stage/` and `Final Stage/tools/`.
- [x] A3. Re-run baseline `node --check` on `app/js/i18n.js`, `app/js/app.js`, `presentation/js/deck.js`.

### PHASE B — Workshop deliverables pack (documents) → `Final Stage/Workshop_Deliverables_Pack.md` (+ `.docx`)
- [x] **B1. Problem statement & persona** (`Nour`, `Ms. Salma`, `Owner` + 5 Whys).
- [x] **B2. Existing solutions + SWOT of WhatsApp groups**.
- [x] **B3. Gap, HMW and selected idea (`3aml eh`) + option matrix (`/20`)**.
- [x] **B4. Value proposition (exact ITI template)**.
- [x] **B5. BMC (9 blocks) + market sizing + idea SWOT + top risk test (`≥90%` daily logs)**.
- [x] **B6. Benchmark grid with `1–5` scores + Dec 2026 store evidence**:

  | Criterion | 3aml eh (Target*) | WhatsApp | Brightwheel | ClassDojo | Seesaw | Local |
  |---|---|---|---|---|---|---|
  | Price (affordable) | 5* | 5 | 1 | 3 | 2 | 3 |
  | Arabic / local fit | 5* | 4 | 1 | 2 | 1 | 4 |
  | Early-years ops (meal/nap/bus) | 5* | 1 | 4 | 1 | 1 | 2 |
  | Privacy / PDPL hosting | 5* | 1 | 2 | 2 | 2 | 3 |
  | Teacher speed | 4* | 3 | 4 | 4 | 3 | 3 |

- [x] **B7. MoSCoW + exact ITI MVP sentence**.
- [x] **B8. GTM + 5-stage funnel (`60 → 24 → 8 pilots / 850 kids → ≥638 → ≥510 WAP`) + First 90 Days**.
- [x] **B9. 60-second pitch (exact template + 108w Slide 1 script)**.
- [x] **B10. Prototype: core flow + Real vs Simulated disclosure**.
- [x] **B11. 3-minute pitch script (~395 words across 7 active slides) + Top-7 Q&A prep**.
- [x] **B12. "Before You Submit" Consistency, Logic & Honesty ledger**.
- [x] B13. Generate `Final Stage/Workshop_Deliverables_Pack.docx` via `Final Stage/tools/build_docx.py`.
- [x] B14. Write `Final Stage/3_Minute_Pitch_Script.md` and `Final Stage/Real_vs_Simulated.md`.

### PHASE C — Presentation final edits (`presentation/`)
- [x] **C1. Fix Slides 1, 2, 3, 5, 6, 7, 8** per `FINAL v3` and table §1.3 + verbatim `notes-7min` scripts.
- [x] **C2. Add 3-minute Workshop Mode (`?mode=3min`, key `M`)** (`180s` sum across slides `[1,2,3,4,5,7,8]`, cues `1:30`/`2:30`, `notes-3min`).
- [x] **C3. Add Q&A appendix slides (`A1–A5`, key `A`, `Esc` returns)** + grouped Overview (`O`).
- [x] **C4. Slide 6 standardized `1–5` benchmark table** + Dec 2026 source & pilot target caption.
- [x] **C5. Slide 7 5-stage funnel + Unit Economics strip (`83.8%` CM, `10.4×`, `4.6 mo`, `21,311`)**.
- [x] **C6. `.tag-evidence` / `.tag-assume` honesty badges** on slides and appendix.
- [x] **C7. Help overlay and 3-card landing `index.html`** updated with all shortcuts and `3aml eh | عامل ايه` brand.
- [x] C8. `?print=1` + `@media print` exported to `Final Stage/3aml_eh_Pitch_Deck_Backup.pdf` (`13` pages, `0` legacy hits).

### PHASE D — MVP app final edits (`app/`)
- [x] **D1. Real vs Simulated modal + simulated badges** (`207` paired AR/EN keys in `i18n.js`).
- [x] **D2. Condensed 40s demo path (`?demo=short`)** across steps `2→6` @ `6.5s`.
- [x] D3. Verified all 6 steps in AR and EN, View Modes (`Dual / Focus Ms. Salma / Focus Nour`), and responsive mobile view (`500×900`).
- [x] D4. Confirmed strict 5 Must-Have scope (zero Phase 2/3 functional leaks).
- [x] D5. Converted PDPL consent row to native `<button>` and added `:focus-visible` outlines.

### PHASE E — Consistency & honesty audit
- [x] E1. Created `Final Stage/Final_Compliance_Checklist.md` (with resolved `P-D-P-I` log verification).
- [x] E2. Number & anti-drift sweep passed via `Final Stage/tools/verify.js`.
- [x] E3. Feature-consistency matrix verified in `Final_Compliance_Checklist.md` and `Workshop_Deliverables_Pack.md`.

### PHASE F — Verification
- [x] F1. `node --check` passed on `app/js/i18n.js`, `app/js/app.js`, `presentation/js/deck.js`.
- [x] F2. `Final Stage/tools/verify.js` passes all automated checks (0 legacy/drift hits, `180s`/`420s`, `207/207` i18n, `45/45` Lucide, Drop-Lowest).
- [x] F3. Headless Chrome screenshots inspected across `1366×768`, `1920×1080`, `3:00` mode, `A1–A5`, and MVP views.
- [x] F4. `--dump-dom` assertions passed for `3min`, `7min`, `step=6 en`, and `step=4 ar`.
- [x] F5. Timed pacing & word-count audit recorded in `Final Stage/Rehearsal_Log_Final_Stage.md`.

### PHASE G — Package & publish
- [x] G1. Updated `README.md` and `FINAL_STAGE_PLAN.md` and re-verified clean suite.
- [x] G2. Committed all final-stage work locally (not pushed).
- [ ] G3. **Push to GitHub only when the user confirms.** Check the remote with `git remote -v` and run `git push`.

---

## 4. Final-stage deliverables checklist
| Deliverable | File |
|---|---|
| 7:00 pitch deck (live) + PDF backup | `presentation/index.html`, `Final Stage/3aml_eh_Pitch_Deck_Backup.pdf` |
| 3:00 workshop pitch + 2:00 Q&A | `presentation/index.html?mode=3min`, appendix A1–A5, `Final Stage/3_Minute_Pitch_Script.md` |
| Working MVP + Real vs Simulated | `app/index.html`, `Final Stage/Real_vs_Simulated.md` |
| All 12 workshop deliverables, labeled evidence/assumption | `Final Stage/Workshop_Deliverables_Pack.md/.docx` |
| Compliance + rehearsal evidence | `Final Stage/Final_Compliance_Checklist.md`, `Final Stage/Rehearsal_Log_Final_Stage.md` |
| Business docs (unchanged) | `Final results/*` |
