# Rafeeq (رفيق) — FINAL STAGE PLAN
_Master plan for the next model/teammate. It reviews everything done so far against the ITI workshop rules and lists every missing item, fix and edit needed to reach the final stage._
_Written: 2026-12-07 · Workspace: `d:\ITI\Bussnis WorkShops\School Project`_

---

## 0. How to use this file (read first)
1. Do the phases **in order** (A → G). Tick each `[ ]` box as you finish it.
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
| 8-slide deck, 7:00 | `presentation/index.html`, `css/deck.css`, `js/deck.js` | Works. Scaling fixed. Bottom control dock: Prev/Next, Notes, Overview, Presenter, timer with **Add/Remove** (H), Fullscreen (F), Hide Bar (B). Budgets `[45,45,50,70,50,55,60,45]` = 420 s; cues at 3:30 and 6:15 |
| Dual-role MVP | `app/index.html`, `app/js/app.js`, `app/js/i18n.js` (188 AR/EN keys), `app/css/app.css` | Works. 6-step day (8:00→5:00), side rail with View Modes (Dual / Focus Ms. Salma / Focus Nour), Next Step, Auto-Play, AR/EN, Reset. Teacher: roster of 4 kids, care tags and notes, grading with live Drop-Lowest, bus milestones, End Workday. Parent: KYC 482910 + PDPL, Today, Dashboard (clickable cards), Day Log. URL params: `step`, `lang`, `mode`, `stage`, `embed`, `role` |
| Landing page | `index.html` | Two cards (Deck / MVP). Shortcut strip is out of date (doesn't show H / B / F) |
| Business docs | `Final results/*` | BMC, Idea SWOT, TAM/SAM/SOM, 5-competitor grid, MoSCoW, 60 s pitch, 1-page GTM with 90-day funnel and assumptions table, financial model, rehearsal log |
| Images | `assets/img/*` | Nour, Youssef, Salma, Mona, Ahmed, Sara, Hoda, `nour_bus_815.jpg` |

### 1.2 Gap matrix: the 12 workshop deliverables vs what we have
| # | Required deliverable (Workshop Deliverables at a Glance) | Have? | Gap → action |
|---|---|---|---|
| 1.1 | Problem statement & persona: "Persona: [name, age, context]. [User] needs [need] because [insight]; it costs them [time/money/stress]." | Partial (story only) | No templated problem statement or persona card → **B1** |
| 1.2 | Existing solutions (Direct / Indirect / As-is) + **SWOT of the existing alternative** | Partial | We have a competitor grid and a SWOT of **our idea**, but no Direct/Indirect/As-is classification and **no SWOT of WhatsApp groups (the as-is habit)** → **B2** |
| 1.3 | Gap & selected idea: "Gap: [need] vs [what exists]. HMW…? Chosen: [idea] because [reason]. Assumes: [key assumption]" | Missing | No "How Might We", no ideas compared, no key assumption → **B3** |
| 1.4 | Value proposition: "For [customer] who [need], our [offering] provides [benefit], unlike [alternative], because [differentiator]." | Partial | The GTM positioning statement isn't in the exact template → **B4** |
| 2.1 | Business Model Canvas (9 blocks) | Yes (docs) | Not shown in the deck → add as an appendix slide (**C6**) |
| 2.2 | Market sizing + idea SWOT + "Test: [top risk]" | Mostly | Each number needs an evidence/assumption label, and the **top risk to test** must be stated → **B5** |
| 2.3 | Competitive benchmark grid with **1–5 scores** per criterion (price, speed, access…) | Partial | Our grid is text only; the workshop wants 1–5 scores plus source and date → **B6**, **C4** |
| 2.4 | MoSCoW + MVP: "MVP: [scope] with [users] for [weeks]; success = [metric]" | Mostly | Need the one-line MVP sentence: 5 Must-Haves, with 3 KGs + 5 nurseries / 850 kids, for 12 weeks; success = ≥60% WAP by Week 4 → **B7** |
| 3.1 | GTM plan + funnel "Aware → Interest → Acquire → Activate → Retain" with numbers | Mostly | The GTM numbers exist but aren't mapped to the workshop's 5 stage names and conversion rates → **B8**, **C5** |
| 3.2 | 60-second elevator pitch: "We help [customer] who [problem]. Our [solution] gives [value], unlike [alternative]. We earn by [revenue]." | Yes | Slide 1 script is 108 words (about 46 s). Add a template-exact version → **B9** |
| 3.3 | Final deck / prototype / MVP: "Core flow… Real: [working part] · Simulated: [faked part]" | Partial | The MVP works, but **nowhere says what is real and what is simulated** → **B10**, **D1** |
| 3.4 | **3-minute pitch & Q&A prep**: "3:00: Problem → Value → Market → Product → GTM → Next steps. Q&A: top 3 questions + evidence or test plan" | **Missing** | We only have a 7:00 deck. **There is no 3:00 version and no Q&A prep** → **B11**, **C2**, **C3** |
| ✔ | Before You Submit: Consistency (problem → value → features), Logic (market → model → launch), **Honesty (evidence vs assumptions, label each answer)** | Partial | The deck has **no evidence/assumption labels** → **C7** |

### 1.3 Deck vs `Full_8_Slide_Pitch_Deck_Content_FINAL_v3.doc` (the content authority)
| Slide | Current problem (seen in screenshots) | Required fix |
|---|---|---|
| 1 | Headline is "Arabic-First Peace of Mind for Egypt's Play Schools & KGs" and the same quote is repeated in a navy box. KPI badges read "EGP 150 / PDPL / EGP 3.75M SOM". Right side has empty space | v3 headline: **"One Arabic-First Hub for Egypt's Early Years — Zero WhatsApp Chaos, Total Peace of Mind."** Split hero: left, Nour at the bus (`nour_bus_815.jpg`); right, an Arabic phone mockup with a green "Safe at School / وصل المدرسة بأمان" badge. Three badges: **"EGP 150 / Student / Year (B2B)" · "EGP 0 Forever for Parents" · "Egypt PDPL & Circular 19 Ready"**. Remove the duplicate quote box |
| 2 | Matches v3 | Keep. Only cleanup: the 3 pain icons should read exactly "WhatsApp Chaos · Zero Bus Visibility · Exposed Behavioral Issues", plus a third pain column for **School Owners** (Circular 19 + PDPL risk) as v3 asks: Parents / Teachers / Owners |
| 3 | **Breaks Gap 4.** PDPL Login is a small header badge instead of pillar #1. Only 4 big cards, with lots of empty space. A **Phase 2 / Phase 3 / Won't strip sits at the bottom** (v3 says roadmap appears on Slide 8 only) | Rebuild as **5 equal pillar cards**: 1 School-Code PDPL Login · 2 Attendance & Manual Bus Alerts · 3 Meal & Nap Tracker · 4 Dynamic Grading Drop-Lowest · 5 Parent Visual Dashboard. Each card gets an icon, a 1-line benefit and a small screenshot or mini-mock from the MVP. **Delete the Phase 2/3/Won't strip** |
| 4 | Works (iframe `../app/index.html?stage=1&step=1`) | Add a small "Real vs Simulated" chip strip under the iframe (see D1). Keep the 4 time chips |
| 5 | Correct numbers. Big empty band under the title | Move the content up, or add an evidence row: "Evidence: MoETE 2025/26, MoSS Nov-2025 census, Colliers · Assumption: 50% urban nursery filter, Yr-3 campus count" |
| 6 | Grid OK. The 2 moat cards are about 60% empty. **No 1–5 scores. NTRA badge missing** | Add a compact **1–5 score row block** (see C4). Shrink the moat cards and add the third badge **"NTRA Software-First Bus Workflow (Zero Hardware Import)"**. Add "Sources & date: store ratings checked Dec 2026" |
| 7 | Bottom 35% empty. **Missing 83.8% CM and 10.4× LTV:CAC** | Add a unit-economics strip: **83.8% unit CM · 10.4× LTV:CAC · 4.6-mo payback · Yr-3 break-even 21,311 students**. Add the 5-stage funnel bar with numbers (C5) |
| 8 | Ask banner is mostly empty. **Missing "EGP 1.0M–1.25M buffer"**. Heading says "SWOT Readiness" | Top strip titled **"SWOT Pre-Emption"**. Ask item 2 becomes "Advisory / seed support (EGP 1.0M–1.25M buffer) to finalize PDPC Sensitive-Data registration". Fill the banner: a QR on the right, plus a "Next 90 days" mini-timeline (Month 1 demos → Month 2 pilots → Month 3 Week-4 KPI review) |

### 1.4 Other issues found
- Landing `index.html`: the shortcut strip lacks **H** (timer), **B** (bar) and **F** (fullscreen). It should also offer the new **3-min mode** and **Q&A appendix** links.
- `README.md`: needs the 3-min mode, Q&A, the Real/Simulated section and the `Final Stage/` docs.
- The deck v3 doc says "Rehearsal sync pending (PDPI)". The extracted `Rehearsal_Evidence_Log_FINAL_v2.doc` now has **0** "PDPI", so that item is resolved. Record this in the compliance pack (E1).
- MVP: nothing tells the jury that push, WhatsApp fallback, QR camera and cloud sync are **simulated in-browser**. That's an honesty gap.
- MVP avatars: `nour.jpg` = `mona.jpg` and `salma.jpg` = `hoda.jpg` (same bytes). That's OK, but don't put Mona and Nour on the same screen.

---

## 2. Decisions already made (don't re-ask)
1. **Two pitch formats in one deck.** Keep the **7:00 full deck** (the team's chosen format in Main_Business_Plan, "subject to facilitator approval"). **Add a 3:00 Workshop Mode** with a 2:00 Q&A, because the ITI rules require "Rehearsed three-minute final pitch and Q&A preparation". Both are selected from the same `presentation/index.html` with a mode switch, `?mode=3min` / `?mode=7min`. The default stays 7min.
2. **Q&A is handled with appendix slides** (not counted in the timer), reachable with key `A` or from Overview.
3. **New documents go to `Final Stage/`** as Markdown plus a generated `.docx` (python-docx is installed: `python -c "import docx"` works). Never overwrite the `Final results/` files.
4. **MVP scope stays at the 5 Must-Haves.** Phase 2/3 features (Issue Tags, live GPS, photos, AI FAQ, InstaPay) must **not** be built into the app. They appear only on Slide 8 and the appendix.
5. Language: deck in English (Arabic UI strings inside the mockups). MVP is bilingual AR/EN, default AR.

---

## 3. Execution plan

### PHASE A — Safety net (10 min)
- [ ] A1. Run `git status`. If there are uncommitted changes, commit them locally: `git add -A; git commit -m "Pre-final-stage snapshot"`. **Don't push yet.**
- [ ] A2. Create the folder `Final Stage/`.
- [ ] A3. Re-run the baseline checks and save the output: `node --check` on `app/js/i18n.js`, `app/js/app.js`, `presentation/js/deck.js`.

### PHASE B — Workshop deliverables pack (documents) → `Final Stage/Workshop_Deliverables_Pack.md` (+ `.docx`)
One document, 12 sections in the exact order of "Workshop Deliverables at a Glance". **Every claim gets a label**, either `[Evidence: source]` or `[Assumption — test: how]`. Use only the numbers from §0.5 and the FINAL docs.
- [ ] **B1. Problem statement & persona.** Template sentence: "Persona: Nour (Om Youssef), 32 _[Assumption]_, working mother in New Cairo with a 4-year-old in KG1 at a private school. Nour needs to know during the day that Youssef arrived safely, ate, napped and is progressing, because school updates arrive scattered across noisy WhatsApp groups with no structure; it costs her about 7 hours of daily anxiety, evening scrolling and missed notices." Add a second persona, Ms. Salma (KG1 teacher: paper notebooks, 9:30 PM DMs). Add a **5 Whys** chain (why are updates missed → buried in replies → WhatsApp has no structure → schools have no affordable Arabic tool → global tools are USD/English/US-hosted).
- [ ] **B2. Existing solutions + SWOT of the alternative.** Direct: Brightwheel, ClassDojo, Seesaw, local apps (Skolera, LumiNest, Parent ApS). Indirect: paper communication notebooks, phone calls to the school, bus-only trackers (SmartBus, Transpooler). As-is: **class WhatsApp/Facebook groups**. Then a **SWOT of WhatsApp groups**: S: free, everyone already has it, instant. W: no structure, updates buried, privacy leaks, no read tracking, teacher after-hours load. O: PDPL enforcement Nov 2026, Circular 19 inspections. T: habit inertia, Meta policy changes, data-law penalties for schools.
- [ ] **B3. Gap, HMW and selected idea.** "Gap: parents need structured, private, timely child updates vs what exists, which is chaotic chat groups or USD/English global apps. **HMW** give Cairo KG parents daily peace of mind without adding work for teachers?" List 3–4 ideas: (a) WhatsApp bot, (b) printed daily report card, (c) a generic K–12 LMS, (d) Arabic-first early-years hub. Score them 1–5 on value, feasibility, cost and compliance. "**Chosen:** (d) because it is the only one that is PDPL-compliant, Arabic-first and fast enough for teachers. **Assumes:** teachers will log in 10 s per update every day, and parents will leave WhatsApp for alerts."
- [ ] **B4. Value proposition (exact template).** "For Greater Cairo parents of 0–6-year-olds who need daily proof that their child is safe, fed and progressing, our Arabic-first school hub provides 10-second teacher updates and a 30-second evening dashboard, unlike chaotic WhatsApp groups or USD-priced US apps, because it is built for Egyptian early years, PDPL-compliant with Egypt hosting, and free for parents (EGP 150/student/yr paid by the school)."
- [ ] **B5. BMC + market sizing + idea SWOT + top risk.** Copy the 9 BMC blocks and the TAM/SAM/SOM table from Main_Business_Plan, with labels: TAM/SAM inputs = Evidence (MoETE 2025/26, MoSS census, Colliers); 50% urban filter, campus averages 150/80 and Yr-3 campus count = Assumption. Idea SWOT from the business plan. **"Test: top risk = teacher logging consistency → measured in the pilot as % of school days with all 5 logs completed (target ≥90%)."**
- [ ] **B6. Benchmark grid with 1–5 scores.** Criteria (same for all): Price for school/parent · Arabic & local fit · Early-years features (meal/nap/bus) · Privacy/PDPL hosting · Ease for teacher (speed). Columns: Rafeeq, WhatsApp groups, Brightwheel, ClassDojo, Seesaw, Local apps. Proposed scores (mark as **team assessment, Dec 2026**):

  | Criterion | Rafeeq | WhatsApp | Brightwheel | ClassDojo | Seesaw | Local |
  |---|---|---|---|---|---|---|
  | Price (affordable) | 5 | 5 | 1 | 3 | 2 | 3 |
  | Arabic / local fit | 5 | 4 | 1 | 2 | 1 | 4 |
  | Early-years ops (meal/nap/bus) | 5 | 1 | 4 | 1 | 1 | 2 |
  | Privacy / PDPL hosting | 5 | 1 | 2 | 2 | 2 | 3 |
  | Teacher speed | 4 | 3 | 4 | 4 | 3 | 3 |

  Add a note: "Rafeeq scores are targets until the pilot validates them (assumption)". Keep the store ratings from the business plan with "source: App Store / Play / Trustpilot, checked Dec 2026".
- [ ] **B7. MoSCoW + MVP sentence.** Copy the MoSCoW lists. Sentence: "**MVP:** 5 Must-Have pillars, with 3 private KGs + 5 licensed nurseries (≈850 kids, their parents and teachers) in New Cairo / Sheikh Zayed / Maadi, for one 12-week term; **success = ≥60% Weekly Active Parents by Week 4** and ≥90% teacher daily-log completion."
- [ ] **B8. GTM + funnel (workshop stage names).** Beachhead, channels and offer from `1_Page_GTM_Plan_FINAL`. Funnel table:

  | Stage | Measurable action | Number | Conversion |
  |---|---|---|---|
  | Awareness | Targeted schools/nurseries contacted | 60 | — |
  | Interest | Demos booked | 24 | 40%* |
  | Acquisition | Pilot MOUs / active pilots | 8 pilots (850 kids) | 33%* |
  | Activation | Parents installed + push opt-in in Week 1 | ≥638 (≥75%*) | 75%* |
  | Retention | Weekly Active Parents by Week 4 (3+ opens/wk) | ≥510 (≥60%) | 80% of activated* |

  `*` = Assumption — to be validated. Add the first-90-days plan (Month 1: outreach and demos; Month 2: 8 pilots live with gate ambassadors; Month 3: Week-4 KPI review → paid conversion, EGP 93K–127.5K ARR).
- [ ] **B9. 60-second pitch (exact template).** "We help Greater Cairo parents of young children who spend hours anxious, digging through chaotic WhatsApp groups to learn whether their child arrived, ate or napped. Our Arabic-first school hub gives teachers 10-second one-tap updates and parents a calm 30-second daily dashboard, unlike WhatsApp chaos or USD-priced US apps that aren't PDPL-compliant. We earn by charging schools EGP 150 per student per year — parents pay nothing." Also keep the 108-word Slide 1 master script.
- [ ] **B10. Prototype: core flow + Real vs Simulated.** "Core flow: parent links with school code 482910 + PDPL consent → teacher taps Present → parent gets Safe at School → care, grade and bus updates → 5 PM dashboard." **Real (working in the MVP):** code validation, consent gating, attendance and roster states, meal/nap/tag logging, the Drop-Lowest grading engine (true min removal, live averages), bus milestone state machine, dashboard calculations, Day Log, AR/EN RTL switching. **Simulated:** push notifications and WhatsApp/SMS fallback (in-browser toasts), QR camera scan (animation), cloud sync between phones (same page state, "Live Sync" pulse), Egypt-cloud hosting and PDPC registration, real student data (demo data), the 96% monthly attendance history and 4.2 cooperation average (seeded values). **Still to test:** teacher logging speed in a real classroom, parent activation rate, push opt-in.
- [ ] **B11. 3-minute pitch script + Q&A prep.** Write a **3:00 script (~400 words at 135 WPM)** with this exact order and budget: Problem 0:30 → Value 0:25 → Market 0:30 → Product (demo, 3 taps) 0:45 → GTM 0:30 → Next steps / Ask 0:20 = 180 s. Then **Q&A prep: the top questions, each with an answer and its evidence or test plan**:
  1. "Why would schools pay if WhatsApp is free?" → Circular 19 audit trail + PDPL liability (Evidence: law texts) + teacher time saved (test: pilot time log). Price below 0.5% of tuition.
  2. "Will busy teachers actually log every day?" → 10-second one-tap design; pilot KPI ≥90% daily completion; 1-hour training; gate ambassadors (Assumption → tested in Weeks 1–4).
  3. "How do you get parents off WhatsApp?" → QR notebook stickers, Week-1 gate ambassador, principal WhatsApp-sunset notice; North Star ≥60% WAP Week 4 (Assumption → measured).
  4. "How are your market numbers built?" → bottom-up from MoETE/MoSS/Colliers (Evidence); SOM = 4.3% of SAM (Assumption).
  5. "What stops ClassDojo or Brightwheel?" → PDPL local hosting and Arabic consent, USD price 11–38× higher, no bus/meal/nap ops.
  6. "Is the data safe / legal?" → Egypt-hosted cloud, explicit Arabic guardian consent, DPO, PDPC registration (the ask) — honest: registration is not done yet.
  7. "What do you need the money for?" → EGP 1.0M–1.25M buffer: PDPC registration, DPO, pilot ops (from the financial model).
  Add a "2:00 Q&A rules" box: answer in at most 20 s, cite evidence, say "we will test this by…" instead of guessing.
- [ ] **B12. "Before You Submit" checklist.** Consistency chain table (problem → value → each of the 5 features). Logic chain (market → model → launch). Honesty table listing **every** number in the deck as Evidence (source) or Assumption (test).
- [ ] B13. Generate `Final Stage/Workshop_Deliverables_Pack.docx` from the Markdown with a small python-docx script (headings, tables, UTF-8 Arabic). Keep the script in `Final Stage/tools/build_docx.py`.
- [ ] B14. Write `Final Stage/3_Minute_Pitch_Script.md` (B11 script + Q&A) and `Final Stage/Real_vs_Simulated.md` (B10) as standalone copies for rehearsal.

### PHASE C — Presentation final edits (`presentation/`)
- [ ] **C1. Fix Slides 1, 2, 3, 6, 7, 8** exactly as in table §1.3 (Slide 4 is in D1, Slide 5 is a layout tweak). Keep each slide's `data-slide` attribute, its speaker notes element and the 1920×1080 canvas. Update the speaker notes to the **verbatim v3 scripts** (Slide 1: 108 words "Every morning in Greater Cairo, Nour puts her four-year-old son Youssef…"; Slides 2–8 from `Full_8_Slide_Pitch_Deck_Content_FINAL_v3.doc`, extracted text in §2 of that doc). After the edits, nothing may overflow or leave a large empty area. Check with a screenshot of every slide at 1366×768 and 1920×1080.
- [ ] **C2. Add 3-minute Workshop Mode** in `deck.js` and `index.html`:
  - `var MODES = { '7min': { slides:[1,2,3,4,5,6,7,8], budgets:[45,45,50,70,50,55,60,45], cues:[210,375] }, '3min': { slides:[1,2,3,4,5,7,8], budgets:[20,25,25,45,25,25,15], cues:[90,150] } }`. The 3min budgets sum to 180. Slide 6 is skipped in 3min mode (its key point is in the Q&A).
  - Mode comes from `?mode=3min|7min` and a dock toggle button "3:00 / 7:00" (key `M`). It is saved to `localStorage`.
  - In 3min mode, navigation skips the excluded slides, the total shows `/ 03:00`, the timer uses the new budgets and cues, and each slide's notes show the **3-min script segment** (add `<aside class="notes notes-3min">` per slide with the B11 text; the existing notes become `notes-7min`).
  - Footer "Slide x / n" must reflect the active mode's count.
- [ ] **C3. Add Q&A appendix slides** (after slide 8, `data-appendix="true"`, excluded from the timer and from the main count, labeled "Appendix A1…A5"):
  - A1 Top-7 Q&A cards (question → 1-line answer → Evidence/Test chip).
  - A2 Business Model Canvas (9 blocks grid).
  - A3 Phase-1 workshop chain: Persona → Problem statement → Existing solutions (Direct/Indirect/As-is) → WhatsApp SWOT → Gap/HMW → Value proposition.
  - A4 Unit economics & financial snapshot (83.8% CM, 10.4×, 4.6 mo, break-even 21,311, Yr-3 EBITDA +EGP 464K, ask EGP 1.0M–1.25M).
  - A5 Real vs Simulated + What we'll test in the pilot.
  - Key `A` jumps to A1. Overview (O) shows the appendix in a separate row. In the Overview, the `Esc` key returns to the main flow.
- [ ] **C4. Slide 6 scores:** render the B6 1–5 table as compact dots or numbers (same criteria for all columns), plus the caption "Team assessment · Dec 2026 · Rafeeq = target, validated in pilot".
- [ ] **C5. Slide 7 funnel:** a horizontal 5-stage bar, Awareness 60 → Interest 24 → Acquisition 8 pilots/850 kids → Activation ≥75% → Retention ≥60% WAP, with `*assumption` markers. Add the unit-economics strip.
- [ ] **C6. Evidence vs Assumption labels (honesty):** add a small reusable chip style `.tag-evidence` (teal, "Evidence") and `.tag-assume` (amber, "Assumption"). Apply them on Slides 5, 6 and 7 and appendix A1/A4. Legend in the footer of those slides.
- [ ] **C7. Help overlay and landing page:** add `M` (mode), `A` (appendix) and `F/H/B` to `#helpOverlay` and to root `index.html`. Add 3 entry links on the landing page: "Full Pitch 7:00", "Workshop Pitch 3:00 + Q&A", "MVP".
- [ ] C8. Keep the print/PDF export working (`@media print`). Each slide prints on its own page; appendix slides print after slide 8. Export a PDF backup with headless Chrome: `chrome --headless=new --print-to-pdf="Final Stage/Rafeeq_Pitch_Deck_Backup.pdf" --no-pdf-header-footer file:///.../presentation/index.html?print=1` (add a `?print=1` mode that shows all slides stacked if one doesn't exist).

### PHASE D — MVP app final edits (`app/`)
- [ ] **D1. Real vs Simulated transparency:**
  - Side rail: a new small button "ⓘ Real vs Simulated" opens a modal listing B10. Add i18n keys in **both** `ar` and `en` (the key counts must stay equal).
  - Mark simulated UI: a tiny "Simulated" / "محاكاة" chip on the push toast, the QR scan overlay and the Live Sync bridge.
  - Slide 4: a chip strip under the iframe: "Real: grading engine, logs, dashboard math · Simulated: push, QR camera, cloud sync".
- [ ] **D2. 3-tap demo path for the 3:00 pitch:** add `?demo=short`. Auto-Play then runs a condensed sequence (KYC done → Present → Care → Grade (shows 2.80 → 3.25) → Dashboard) in about 40 s, with 6–8 s per beat. The normal Auto-Play stays as it is.
- [ ] D3. Verify all 6 steps in AR and EN, all 3 view modes and mobile width (≤960 px role bar): no clipped text, every button responds. Fix any button that does nothing.
- [ ] D4. **Scope guard:** search the app for Phase 2/3 features (`Issue`, `GPS map`, `photo`, `InstaPay`, `AI`). None may be functional in the app. The only allowed mention is the "Manual bus, no GPS hardware" text.
- [ ] D5. Accessibility polish: all interactive elements are `<button>`s with visible focus; text contrast ≥4.5:1; minimum font size 12 px inside the phones at a 1366×768 window.

### PHASE E — Consistency & honesty audit
- [ ] E1. Write `Final Stage/Final_Compliance_Checklist.md`: a table of the 12 deliverables → file + slide + status, the "Before You Submit" 3 checks, and the note "Rehearsal Log PDPI sync resolved (0 occurrences in FINAL_v2)".
- [ ] E2. Number sweep: script-search the deck, app and docs for every §0.5 number and confirm they're identical everywhere (e.g. `3.75M`, `7.50M`, `87.60M`, `457.31M`, `83.8%`, `10.4`, `60%`, `482910`, `2.80`, `3.25`, `96%`). Search for drift values that must **not** exist: `75,000`, `12:30`, `45-min`, `1:45`, `PDPI`.
- [ ] E3. Feature-consistency: problem pains (Slide 2) ↔ value (Slide 1/3) ↔ 5 MVP pillars (Slide 3) ↔ app steps (Slide 4). Every pain maps to at least one pillar, and every pillar to an app step.

### PHASE F — Verification (must all pass before declaring done)
- [ ] F1. `node --check` on `app/js/i18n.js`, `app/js/app.js`, `presentation/js/deck.js` → no output, exit 0.
- [ ] F2. Update and run `C:\Users\Hindawi\.gemini\antigravity\brain\673627c6-2288-4401-aef8-a34ba0de2c0d\scratch\verify.js` (or copy it to `Final Stage/tools/verify.js`). Must print: AR = EN key count, 0 empty; Lucide missing `[]`; 7min budgets sum 420; **3min budgets sum 180**; Drop-Lowest Phonics=3 → raw 2.80 / drop 3.25.
- [ ] F3. Headless Chrome screenshots (use `Start-Process ... -Wait`, flags `--headless=new --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000`) at **1366×768 and 1920×1080** for: every main slide in 7min mode, every slide in 3min mode, appendix A1–A5, MVP steps 1/4/6 in AR and EN, focus-parent, mobile 420×900. Inspect each: no clipping, no overlap with the dock, no large empty areas.
- [ ] F4. `--dump-dom` checks: `presentation/index.html?mode=3min#/1` shows `/ 03:00`. `app/index.html?step=6&lang=en` contains `96%`, `3.25`, `4.2`, `Workday Ended`. `app/index.html?step=4` contains `3.25`.
- [ ] F5. Time two out-loud rehearsals (7:00 and 3:00). Log them in `Final Stage/Rehearsal_Log_Final_Stage.md` (date, run #, actual time per slide, fixes).

### PHASE G — Package & publish
- [ ] G1. Update `README.md`: modes (`?mode=3min|7min`), keys (M, A, H, B, F, N, O, P), appendix, the Real-vs-Simulated button, `?demo=short`, the `Final Stage/` contents.
- [ ] G2. Commit: `git add -A; git commit -m "Final stage: 3-min mode, Q&A appendix, workshop deliverables pack, v3 slide fixes, real-vs-simulated"`.
- [ ] G3. **Push to GitHub only when the user confirms.** Check the remote with `git remote -v` and run `git push` (may need network access).

---

## 4. Final-stage deliverables checklist (what the jury gets)
| Deliverable | File |
|---|---|
| 7:00 pitch deck (live) + PDF backup | `presentation/index.html`, `Final Stage/Rafeeq_Pitch_Deck_Backup.pdf` |
| 3:00 workshop pitch + 2:00 Q&A | `presentation/index.html?mode=3min`, appendix A1–A5, `Final Stage/3_Minute_Pitch_Script.md` |
| Working MVP + Real vs Simulated | `app/index.html`, `Final Stage/Real_vs_Simulated.md` |
| All 12 workshop deliverables, labeled evidence/assumption | `Final Stage/Workshop_Deliverables_Pack.md/.docx` |
| Compliance + rehearsal evidence | `Final Stage/Final_Compliance_Checklist.md`, `Final Stage/Rehearsal_Log_Final_Stage.md` |
| Business docs (unchanged) | `Final results/*` |

## 5. Re-plan triggers (stop and ask the user if any happen)
- The facilitator or user says the final pitch must be **only** 3:00 (or only 7:00). Then drop the other mode instead of keeping both.
- A FINAL doc number conflicts with another FINAL doc (e.g. a different SOM or price). Don't pick one; ask.
- The user wants Phase 2/3 features in the MVP. This contradicts the MoSCoW scope.
- Headless Chrome screenshots stop working in the sandbox, or `git push` needs credentials.
- Any edit would require changing files in `Final results/`, `results/` or `rules for outcomes/`.