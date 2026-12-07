# 3aml eh (عامل ايه) — ITI Workshop Deliverables Pack
**Project:** 3aml eh (`عامل ايه`) — Arabic-First Early-Years Communication, Child Safety & KG Grading Platform  
**Target Market:** Private Play Schools (Ages 0–4) & Kindergartens (KG1–KG2, Ages 4–6) in Greater Cairo, Egypt  
**Business Model:** B2B Annual SaaS — **EGP 150 / student / year** (`~EGP 12.50/month`) · **EGP 0 forever for parents** (`MoETE Decree No. 420` compliant)  
**Honesty Convention:** Every factual claim is tagged `[Evidence: <source>]` and every forecast/target/benchmark assumption is tagged `[Assumption — test: <validation plan>]`.

---

## Section 01 — Problem & Value

### 1.1 Problem Statement & Target Personas (Deliverable 1)
* **Primary Parent Persona (Exact ITI Template):**  
  **Persona:** Nour (Om Youssef), 32 `[Assumption — test: collect guardian demographics in Week-1 onboarding survey across 8 pilots]`, working mother in New Cairo with a 4-year-old son, Youssef, enrolled in KG1 at a private school. **Nour** needs **real-time daily proof that Youssef arrived safely at school, ate his lunch, napped, and is progressing fairly** because **school updates arrive scattered across noisy WhatsApp groups with no privacy or structure**; it costs her **~7 hours of daily anxiety `[Assumption — test: measure baseline guardian anxiety & DM count in Week-0 intake]`, evening scrolling through `60+` `'تم العلم، شكراً'` replies `[Evidence: Final_Presentation_Outline_FINAL.docx / Cairo KG parent chat observation]`, and missed critical notices.**
* **Secondary Educator Persona:**  
  **Ms. Salma**, 28 `[Assumption]`, KG1 Homeroom Teacher (Butterflies Class, ~20–25 children). Needs **under-10-second structured mobile logging and early-years rubrics** because **handwritten paper notebooks (`كراسة المتابعة`), exam-based K–12 LMS tools, and 9:30 PM personal WhatsApp DMs** force unpaid after-hours admin work `[Evidence: Main_Business_Plan.pdf]`.
* **Buyer Persona:**  
  **Private KG Principal / Play School Owner** in Greater Cairo (`EGP 30,000+` annual tuition) facing unannounced **MoETE Circular No. 19** safety/bus-matron inspections `[Evidence: MoETE Circular No. 19, Nov 2025]` and strict child-data liabilities under **Egypt PDPL Law No. 151/2020** (`EGP 500K–5M` penalties) `[Evidence: Egypt PDPL Law No. 151/2020, enforced Nov 2026]`.

#### 5 Whys Root-Cause Chain
1. **Why is Nour anxious for 7 hours a day?** She does not know whether Youssef stepped off the morning school bus safely, ate, napped, or experienced a behavioral issue until evening.
2. **Why don't those updates reach her clearly?** Teachers post unstructured group messages at irregular times that disappear under `60+` `"تم العلم، شكراً"` replies.
3. **Why do teachers use unstructured WhatsApp groups and paper notebooks?** Schools lack an affordable, `<10-second` Arabic-first early-years workflow built for KG care and rubrics.
4. **Why don't schools buy global platforms like Brightwheel, ClassDojo, or Seesaw?** Global tools cost `11×–38×` more in USD, charge parent paywalls (`$69.99/yr`), lack native Arabic RTL + Egyptian bus workflows, or host data on US servers.
5. **Why is US cloud hosting now a critical problem for Egyptian schools?** **Egypt PDPL Law No. 151/2020** (enforced Nov 2026) classifies under-15 children's data as *Sensitive Personal Data* requiring local Egypt hosting and explicit written Arabic guardian consent, while **MoETE Circular No. 19** mandates verifiable bus-matron and pickup audit trails `[Evidence: PDPL Law 151/2020 & MoETE Circular No. 19]`.

---

### 1.2 Existing Solutions & SWOT of the Current Alternative (Deliverable 2)
| Category | Alternatives Available Today | How Parents / Schools Currently Cope |
|---|---|---|
| **Direct Alternatives** | Brightwheel, ClassDojo, Seesaw (global); Skolera, LumiNest, Parent ApS (local/regional) | International campuses occasionally pay USD for K–12 LMS (Skolera) or US daycares use Brightwheel/Seesaw, while nurseries buy fragmented reporting apps `[Evidence: Main_Business_Plan.pdf Task 3]`. |
| **Indirect Alternatives** | Paper daily notebooks (`كراسة المتابعة`), phone calls to school reception/bus matrons, dedicated hardware GPS bus apps (SmartBus, Transpooler) | Parents call bus matrons at 2:45 PM or read scribbled paper notes at 5:00 PM; imported GPS vehicle trackers face NTRA/ETIT regulatory hurdles `[Evidence: Main_Business_Plan.pdf]`. |
| **Current State (As-Is Habit)** | **Class & Bus WhatsApp / Facebook Groups** | `90%+` day-to-day fallback used by Egyptian private KGs and Play Schools for announcements, lunch reminders, and frantic parent queries `[Assumption — test: measure % of pilot campuses using WhatsApp groups at Day 0]`. |

#### SWOT Analysis of Class WhatsApp Groups (the As-Is Alternative)
| Dimension | Assessment of Class WhatsApp Groups | Classification |
|---|---|---|
| **Strengths (Internal)** | EGP 0 direct software fee; pre-installed on nearly every Cairo parent and teacher smartphone; instant native Arabic text & voice notes. | `[Evidence: consumer app ubiquity]` |
| **Weaknesses (Internal)** | Zero message structure (`60+` `"تم العلم، شكراً"` replies bury urgent notices); leaks private child medical/behavioral incidents to `40+` families; zero attendance read-receipts, care sheets, or KG grading rubrics; invades teachers' evenings with 9:30 PM personal DMs. | `[Evidence: Final_Presentation_Outline_FINAL.docx Slide 2]` |
| **Opportunities (External)** | Nov 2026 Egypt PDPL enforcement and Nov 2025 MoETE Circular No. 19 unannounced bus/pickup audits create an urgent reason for principals to move child data off informal personal chat groups. | `[Evidence: PDPL Law 151/2020 & Circular No. 19]` |
| **Threats (External)** | Deep habit inertia among busy parents and budget-tight nurseries; severe school liability if child photos/records leak publicly or foreign servers breach PDPL (`EGP 500K–5M` penalties). | `[Evidence: PDPL penalty framework]` / `[Assumption — test: pilot inertia tracking]` |

---

### 1.3 Gap, How Might We (HMW) & Selected Idea (Deliverable 3)
* **Identified Gap:** Greater Cairo parents need **private, structured, real-time Arabic verification** of morning arrival, meals/naps, fair KG grading, and bus dismissal vs. what exists today—either chaotic public WhatsApp chats or USD-priced, English-first, US-hosted platforms.
* **How Might We (HMW) Question:** *"How might we give Greater Cairo Play School and KG mothers calm daily proof of their child's safety, care, and learning progress in under 30 seconds without adding after-hours work for teachers or violating Egypt PDPL and Decree 420 rules?"*

#### Brainstormed Options & Decision Matrix (`1–5` Team Evaluation — `[Assumption]`)
| Candidate Idea | Parent Value | Teacher Speed | Cost & Decree 420 Fit | PDPL & Circular 19 Fit | Total (`/20`) | Verdict |
|---|---|---|---|---|---|---|
| **(a) Automated WhatsApp Chatbot** | 3 | 2 | 3 | 1 | `9` | Rejected — stays inside WhatsApp, high `$0.0135/msg` broadcast cost, lacks EYFS/SBG UI |
| **(b) Standardized Paper Daily Card** | 2 | 2 | 5 | 2 | `11` | Rejected — zero real-time 8:15 AM or 2:55 PM bus safety alerts |
| **(c) Generic K–12 Exam LMS** | 2 | 1 | 3 | 4 | `10` | Rejected — built for Grade 10 exams, too slow for 4-year-old nap/meal/rubric workflows |
| **(d) `3aml eh (عامل ايه)` Arabic-First Early-Years Hub** | **5** | **5** | **5** | **5** | **`20`** | **Selected** — `<10s` 1-tap teacher workflow, `EGP 0` parents, Egypt cloud PDPL + bus audit trail |

* **Chosen Rationale:** Idea **(d) `3aml eh` (`عامل ايه`)** is the only option closing all four gaps simultaneously: native Arabic RTL UX, 10-second teacher care/grading logs, software-first manual bus alerts, and Egyptian cloud compliance at `EGP 150/student/year` B2B.
* **Key Assumptions Requiring Validation:**
  1. KG teachers will consistently log attendance, care, grades, and bus status in `≤10s` per update (`≥90%` of school days completed) `[Assumption — test: 12-week pilot telemetry]`.
  2. Parents will shift out of WhatsApp chaos once onboarded via notebook QR stickers and Week-1 Gate Ambassadors (`≥60%` Weekly Active Parents by Week 4) `[Assumption — test: Week-4 pilot retention audit]`.

---

### 1.4 Value Proposition Statement (Exact ITI Template — Deliverable 4)
> *"For **Greater Cairo parents of 0–6-year-olds and private Play School/KG educators** who **need reliable daily proof that their child arrived safely, ate, napped, and is progressing fairly without noisy WhatsApp groups**, our **Arabic-first school communication and early-years hub, 3aml eh (`عامل ايه`),** provides **10-second one-tap teacher logging and a calm 30-second evening visual progress dashboard**, unlike **chaotic WhatsApp groups or USD-priced, US-hosted apps (Brightwheel, ClassDojo, Seesaw)**, because **it unifies Circular-19 bus audit logs, UK EYFS / US 1–4 SBG Drop-Lowest rubrics, and Egypt-hosted PDPL child-consent compliance at EGP 150/student/year B2B (`EGP 0` forever for parents)**."*

---

## Section 02 — Business & Market

### 2.1 Business Model Canvas — 9 Building Blocks (Deliverable 5)
| BMC Block | `3aml eh (عامل ايه)` Implementation | Label |
|---|---|---|
| **1. Customer Segments** | **Paying B2B Customers:** MoSS-licensed Play Schools/Nurseries (`60–120` kids) & Private/International KGs (`150–300` KG kids) in Greater Cairo (`EGP 30,000+` tuition; owners/principals sign off). **Daily End Users (B2C):** Mothers like Nour (`Om Youssef`), KG teachers like Ms. Salma, admins, bus matrons. | `[Evidence: MoSS/MoETE segment def]` / `[Assumption: pilot profile]` |
| **2. Value Propositions** | **For Parents (`EGP 0`):** Instant Arabic `"Safe at School"` alert (`8:15 AM`), Meal & Nap chips, manual bus approach alert (`10 mins`), and `30-sec` Progress Dashboard (`96%` attendance, smiley trend, `3.25 Proficient`). **For Schools/Teachers:** `10-sec` 1-tap logging, UK EYFS (`17 ELGs`) & US `1–4 SBG` Drop-Lowest grading fairness, Circular 19 audit trail, Egypt PDPL consent logs. | `[Evidence: MVP_User_Journey_v3.docx]` |
| **3. Channels** | **B2B:** Direct 15-min live Circular-19 & PDPL compliance demos to principals + school-owner peer referrals. **B2C Parent Activation:** School-issued QR stickers on notebooks, Week-1 Gate Ambassadors at pickup/drop-off, pinned WhatsApp migration link, free Push + WhatsApp fallback deep-links. | `[Evidence: 1_Page_GTM_Plan_FINAL.docx]` |
| **4. Customer Relationships** | **For Schools:** `24-hr` white-glove roster import, `1-hr` staff workshop, pre-built EYFS/SBG templates, Arabic support. **For Parents:** 3-screen Arabic self-onboarding via school code `482910`, zero-ad UX, automated fallback reminders for unread critical alerts. | `[Evidence: Main_Business_Plan.pdf Task 1]` |
| **5. Revenue Streams** | **Core SaaS:** `EGP 150 / student / year` (`~EGP 12.50/mo`, `<0.5%` tuition) paid annually by school. **Parents pay `EGP 0`** (`MoETE Decree No. 420` compliant). **Expansion:** `5×` Primary Grades `1–6` campus upsell (`EGP 7.50M` SOM), high-volume alert packs, Phase 3 AI FAQ / InstaPay modules. | `[Evidence: Main_Business_Plan.pdf & Decree 420]` |
| **6. Key Resources** | Local engineering team; Egypt-hosted cloud infrastructure (PDPL Law 151/2020); Dynamic Grading Engine (UK EYFS, US 1–4 SBG, Drop-Lowest); PDPC-registered DPO & Sensitive-Data license (funded via seed ask); bilingual onboarding reps. | `[Evidence: Financial_Model_EGP150_FINAL.docx]` |
| **7. Key Activities** | Low-friction mobile/web product engineering; school-code `482910` KYC & explicit written Arabic PDPL consent logging (under-15 rule); campus onboarding & gate activation; `72-hr` PDPL SLA & `180-day` Cybercrime Law access logging; NTRA WhatsApp/SMS gateway orchestration. | `[Evidence: PDPL Law 151/2020 & Main_Business_Plan]` |
| **8. Key Partners** | Greater Cairo private KGs & Play Schools; local Egyptian cloud hosting providers; NTRA-licensed WhatsApp Business API & A2P SMS aggregators; outsourced PDPC-registered DPO & local EdTech legal counsel. | `[Evidence: Main_Business_Plan.pdf Task 1]` |
| **9. Cost Structure** | **Fixed:** Engineering salaries, local Egypt cloud + encrypted DB, PDPC licensing & DPO retainer, B2B sales & Gate Ambassador OpEx. **Variable (`EGP 24.24/student/yr` COGS blend):** Free In-App Push first (`90%+`), WhatsApp Business API (`$0.0135/msg`), A2P SMS (`$0.028–$0.035/msg`) emergency fallback only. | `[Evidence: Financial_Model_EGP150_FINAL.docx]` |

---

### 2.2 Market Sizing (TAM / SAM / SOM), Proposed Idea SWOT & Top Risk Test (Deliverable 6)

#### Market Sizing Table (Priced at `EGP 150 / student / year`)
| Market Tier | Segment Definition | Children / Students | Annual ARR (`EGP`) | Label & Source / Validation Test |
|---|---|---|---|---|
| **TAM** | `1,283,881` MoETE Formal KG (ages `4–6`) + `1,764,881` MoSS Nurseries (`48,225` sites, ages `0–4`) | `3,048,762` | **EGP 457.31M** | `[Evidence: MoETE Statistical Summary 2025/2026 & MoSS National Nursery Census Nov 2025]` |
| **SAM (Full)** | Greater Cairo Private KG (`24.87%` share × `54%` Cairo = `172,449`) + Cairo Nurseries (`23.32%` = `411,568`) | `584,017` | **EGP 87.60M** | `[Evidence: MoETE, MoSS & Colliers International Egypt K–12 Report]` |
| **SAM (Urban Filter)** | Greater Cairo Private KG (`172,449`) + Top `50%` Urban Play Schools (`205,784`) | `378,233` | **EGP 56.73M** | `[Assumption (50% filter) — test: verify nursery digital readiness across Days 1–60 outreach]` |
| **SOM (Year 3 Wedge)** | `100` Private KGs (`×150 = 15,000`) + `125` Play Schools (`×80 = 10,000`) (`~4.3%` full SAM) | `25,000` | **EGP 3.75M** | `[Assumption — test: pilot conversion rate & Year-1 cohort retention]` |
| **SOM (+ Primary Upsell)** | `50` Partner Greater Cairo Campuses expanded across KG–Grade 6 (`50 × 1,000`) | `50,000` | **EGP 7.50M** | `[Assumption — test: Year-1 principal expansion intent survey at pilot Term-1 review]` |

* **Structural Insight `[Evidence]`:** Private schools hold just `9.8%` of overall Egyptian K–12 enrollment, yet surge to **`24.87%`** in formal Kindergarten (`2.5×` average), with **`54%`** of private students concentrated in Greater Cairo `[Evidence: MoETE 2025/2026 & Colliers]`.

#### Proposed Idea SWOT (`3aml eh / عامل ايه` Internal & External Analysis)
* **Strengths (Internal):** Native RTL early-years UX solving Nour's daily anxiety; unified safety + UK EYFS / US SBG grading; `EGP 150/yr` B2B (`11×–38×` cheaper than Brightwheel, `EGP 0` parents); software-first manual/matron bus flow requiring zero imported GPS hardware `[Evidence: Financial_Model & Main_Business_Plan]`.
* **Weaknesses (Internal):** Dependent on consistent daily logging by busy KG teachers; B2B school vendor approvals follow academic term cycles; zero initial brand equity vs. WhatsApp `[Assumption — test: track daily log completion & term budget cycle]`.
* **Opportunities (External):** Nov 2026 PDPL Sensitive Child Data enforcement blocks US-hosted rivals `[Evidence: PDPL Law 151/2020]`; Nov 2025 MoETE Circular No. 19 inspections create urgency `[Evidence: Circular No. 19]`; `24.87%` Private KG share & `5×` Primary upsell `[Evidence: MoETE]`.
* **Threats (External):** Free WhatsApp habit inertia `[Assumption]`; regulatory fines (`EGP 500K–5M`) if PDPL/NTRA compliance lags `[Evidence: PDPL/NTRA rules]`; local rivals (LumiNest, Skolera, Parent ApS); tuition cap inflation pressure (`MoETE Decree 420`).
* **Top Risk to Test First:** **Daily Teacher Logging Consistency & Speed** — *Test:* Instrument pilot telemetry across the 8 launch sites (12 weeks) to verify **Test Metric 1:** `≥90%` of school days have full Attendance + Care + Bus logs completed, and **Test Metric 2:** median logging time stays `≤10 seconds` per update.

---

### 2.3 Competitive Benchmark Grid (`1–5` Scores + Evidence Matrix — Deliverable 7)

#### Standardized `1–5` Scoring Grid (Higher = Stronger Customer/Regulatory Fit)
| Evaluation Criterion (Same Scale Across All Options) | `3aml eh` (`عامل ايه`) (Target*) | WhatsApp Groups | Brightwheel | ClassDojo | Seesaw | Local Apps (Skolera / LumiNest) |
|---|---|---|---|---|---|---|
| **Price Affordability (B2B & Parent Free)** | **5*** | 5 | 1 | 3 | 2 | 3 |
| **Arabic RTL & Egyptian Curriculum Fit** | **5*** | 4 | 1 | 2 | 1 | 4 |
| **Early-Years Ops (Meal / Nap / Bus Alerts)** | **5*** | 1 | 4 | 1 | 1 | 2 |
| **Privacy & Egypt PDPL Local Hosting** | **5*** | 1 | 2 | 2 | 2 | 3 |
| **Teacher Speed & Low Friction** | **4*** | 3 | 4 | 4 | 3 | 3 |
| **Total Score (`/25`)** | **`24 / 25*`** | `14 / 25` | `12 / 25` | `12 / 25` | `9 / 25` | `15 / 25` |

> **Honesty Tag:** Competitive app features, USD prices, and store ratings below are `[Evidence: App Store, Google Play, Trustpilot, & competitor pricing pages checked Dec 2026]`. **`1–5` scores represent structured team assessment; `3aml eh` scores marked `*` are design targets `[Assumption — to be validated in 12-week Greater Cairo pilot]`**.

#### Detailed Evidence Comparison Matrix
| Criteria | `3aml eh (عامل ايه)` | WhatsApp Groups | Brightwheel | ClassDojo | Seesaw | Local Apps (Skolera / LumiNest) |
|---|---|---|---|---|---|---|
| **Price** | `EGP 150/kid/yr` (B2B); `EGP 0` parents, ad-free | Free consumer app | `$36–$120/kid/yr` USD + `~3%` fees (`11×–38×` cost) | Free base; `$69.99/yr` parent paywall | `~$2,500/yr` min school license (USD) | LumiNest `EGP 1K/mo`; Skolera custom B2B |
| **Features** | Arabic RTL, bus & meal/nap logs, UK/US Drop-Lowest grading, Egypt PDPL | Unstructured chat; no bus, care, grading, or privacy | Daily sheets & billing; no bus, read receipts, or EYFS; US cloud | Behavior points & feed; no bus/meals/rubrics; auto-translate | Portfolios; no bus/meals/formulas; English-first | Siloed K–12 LMS (Skolera) or basic nursery sheets (LumiNest) |
| **Target Users** | Cairo Play Schools (`0–4`), KGs (`4–6`) & Primary | General public (`3B+` users) | US daycares & Pre-K (`0–5`); `1M+` Play | Global K–12 (`KG–G5`); `50M+` Play | Pre-K–Primary (`4–11`); `5M+` Play | Egypt K–12 (Skolera) or nurseries (LumiNest, Parent ApS) |
| **Reviews** | Pre-pilot target (`24/25*`) | `4.6★` iOS / `4.2★` Play; chat noise | `4.9★` iOS / `1.3★` Trustpilot; fees | `4.8★` stores / Poor Trustpilot; paywall backlash | `4.8★` iOS / `3.2★–4.1★` Play; Android crashes | Parent ApS `4.7★` iOS / `4.0★` Play; fragmented |

---

### 2.4 MoSCoW Feature Prioritization & MVP Scope (Deliverable 8)
* **MUST HAVE (Strictly What Ships in Lean MVP Today):**
  1. **School-Code / QR Login & Arabic PDPL Consent:** 6-digit code (`482910`) / QR scan with explicit written Arabic guardian consent under PDPL Law 151/2020.
  2. **Attendance & Manual Bus Status Alerts:** 1-tap teacher attendance (`"Safe at School"`) + manual bus milestones (`At School` → `Boarded 2:30 PM` → `Approaching 10m 2:55 PM` → `Arrived Safely`).
  3. **One-Tap Meal & Nap Tracker:** 5-second care logging (`Ate Full / Ate Half / Didn't Eat`; `40m / 20m / No Nap` + quick tags & note).
  4. **Core Dynamic Grading Templates:** UK EYFS (`17 ELGs`: Emerging/Expected), American `1–4` SBG, & `1–5 ★` cooperation rubrics with live Weighted Average & **Drop-Lowest Fairness Formula** (`2.80 → 3.25 Proficient`).
  5. **Parent Visual Progress Dashboard:** Single 30-sec Arabic screen showing attendance (`96%`), care summary, green smiley trend (`4.2/5 ★`), and mastery bars.
* **SHOULD HAVE (Phase 2 — Commercial Launch):** Private Issue Tags (`#Behavior_Youssef`), Live Software-First Matron Bus GPS + Zero-Child-Left-Behind Cabin Sweep, Drag-and-Drop Grading Builder (`GLD` & `65/35` Decaying Average), Emergency Broadcasts.
* **COULD HAVE (Phase 3 — Scale & Upsell):** PDPL-Watermarked Photo/Video Feed, AI School FAQ Assistant, EGP Tuition & InstaPay Fee Tracker.
* **WON'T HAVE (Explicitly Out of Scope):** Parent-to-parent group chat, imported dedicated GPS vehicle hardware (NTRA ban), live classroom CCTV streaming, gamified toddler avatars & parent paywalls.

> **Exact ITI MVP Scope Sentence:**  
> **MVP:** 5 Must-Have pillars (`School-Code PDPL Login`, `Attendance & Manual Bus Alerts`, `1-Tap Meal & Nap Tracker`, `Dynamic Grading Drop-Lowest`, `Visual Progress Dashboard`), deployed with **3 private KGs + 5 licensed nurseries (`~850` kids, their parents, and homeroom teachers) in New Cairo, Sheikh Zayed, and Maadi**, for **12 weeks (Free First Term Pilot)**; **success = `≥60%` Weekly Active Parents by Week 4 and `≥90%` daily teacher log completion.** `[Assumption — pilot KPI target]`

---

## Section 03 — Go-to-Market & Build

### 3.1 Go-to-Market Plan, 5-Stage Funnel & Unit Economics (Deliverable 9)
* **Beachhead Segment:** `2–3` private/international KG schools (`avg. 150` KG students) + `3–5` premium licensed nurseries (`avg. 80` children) in **New Cairo (Fifth Settlement), Sheikh Zayed, and Maadi** (`EGP 30,000+` annual tuition) `[Evidence: 1_Page_GTM_Plan_FINAL.docx]`.
* **Launch Offer:** **Free First Term Pilot (`~12 weeks`)** covering all 5 Must-Have MVP features, 24-hr roster upload, Arabic PDPL setup, 1-hr staff workshop, and Week-1 Gate Ambassadors. Converts at `EGP 150/student/year` B2B (`EGP 0` parents forever).
* **Unit Economics `[Evidence: Financial_Model_EGP150_FINAL.docx]`:** Unit Contribution Margin **`83.8%` (`EGP 125.76/student/yr` after `EGP 24.24` COGS)** · Blended CAC `EGP 48.40/student` `[Assumption]` · **CM-Adjusted LTV:CAC `10.4×`** (`4.0-yr` school retention horizon `[Assumption]`) · **Payback `4.6 months`** · Year-3 Operating Break-Even **`21,311` students (`EGP 3.20M` ARR)** · Year-3 EBITDA **`+EGP 464,000`**.

#### Customer Acquisition Funnel (Exact 5 Workshop Stages — Days 1–90)
| Funnel Stage | Measurable Action | Target Volume | Stage Conversion | Status |
|---|---|---|---|---|
| **1. Awareness** | Targeted Greater Cairo KGs & Play Schools contacted | `60` schools/nurseries | — | `[Assumption — to validate Days 1–30]` |
| **2. Interest** | Live 15-min Circular-19 & PDPL safety demos booked | `24` demos | `40%` of reached | `[Assumption — to validate Days 1–30]` |
| **3. Acquisition** | Pilot MOUs signed & live (`3` KGs × `150` + `5` nurseries × `80`) | `8` pilots (`850` kids) | `33%` demo-to-pilot | `[Assumption — to validate Days 31–60]` |
| **4. Activation** | Parents scan notebook QR via Gate Ambassador & opt into Push (Wk 1) | `≥638` parents | `≥75%` install/opt-in | `[Assumption — to validate Week 1]` |
| **5. Retention** | Weekly Active Parents (`3+ opens/wk`) by Week 4 → Paid Annual | `≥510` WAP (`EGP 93K–127.5K` ARR) | `≥60%` total (`80%` of activated) | `[Assumption — North-Star KPI Week 4]` |

* **First 90 Days:** **Month 1 (Days 1–30):** 60 outreach → 24 demos → 3–4 initial MOUs signed. **Month 2 (Days 31–60):** 8 pilots live (`850` kids) + Week-1 Gate Ambassadors deployed (`≥75%` install target). **Month 3 (Days 61–90):** Week-4 Principal KPI review (`≥510` WAP, `≥60%`) → convert `6–8` pilots (`EGP 93,000–127,500` ARR) + launch owner-referral wave.

---

### 3.2 60-Second Elevator Pitch (Deliverable 10)
* **Exact ITI 3-Sentence Workshop Template:**  
  *"We help **Greater Cairo parents of 0–6-year-old children and kindergarten teachers** who **suffer 7 hours of daily anxiety and evening burnout searching noisy WhatsApp groups for basic arrival, meal, and bus updates**. Our **Arabic-first school hub, 3aml eh (عامل ايه),** gives **teachers 10-second one-tap updates, fair UK EYFS / US SBG Drop-Lowest grading, and parents a calm 30-second evening dashboard**, unlike **unstructured WhatsApp chaos or USD-priced US apps that violate Egypt PDPL child-data hosting rules**. We earn by **charging schools EGP 150 per student per year while keeping the app 100% free forever for parents**."*
* **Master Slide 1 Verbatim Script (7:00 Deck — 108 Spoken Words / `46.3s @ 140 WPM`):**  
  *See `presentation/index.html` Slide 1 notes and `Final_Presentation_Outline` (`225` partner sites — `100` KGs and `125` nurseries, `EGP 3.75M` SOM doubling to `EGP 7.50M` Primary upsell).*

---

### 3.3 Prototype / MVP Core Flow & Real vs. Simulated Disclosure (Deliverable 11)
* **Core Flow Demonstrated Live:** Step 1 (`8:00 AM` School Code `482910` + Arabic PDPL consent) → Step 2 (`8:15 AM` Present → `"Safe at School"` alert) → Step 3 (`12:45 PM` Meal + `40m` Nap + care tags/notes) → Step 4 (`1:30 PM` `4/5 ★` + Phonics `3`, Drop-Lowest `2.80 → 3.25`) → Step 5 (`2:30–2:55 PM` Manual Bus Milestones) → Step 6 (`5:00 PM` `96%` Progress Dashboard & Day Log).
* **REAL (Working Live in Browser Code):** 6-digit school-code (`482910`) validation & consent button gating; 4-student class roster cycling; 1-tap Meal/Nap/Tag & custom note persistence; dynamic Drop-Lowest formula engine (automatically finds and drops lowest of 5 scores across editable chips & frameworks); manual bus milestone progression; live dashboard cards, behavioral average calculation, chronological Day Log; instant AR/EN RTL/LTR switching & Dual/Focus views.
* **SIMULATED (In-Browser Prototype Mocks):** Push notification banners & toasts (no APNs/FCM server or live WhatsApp API `$0.0135` gateway call); QR scanner viewfinder animation (auto-fills `482910` after `1.0s`); real-time cloud sync (`syncPulse` between teacher & parent screens runs via shared in-memory state); Egypt cloud hosting & PDPC Sensitive-Data registration (architecture target / funding ask); seeded 30-day history (`96%` `23/24` attendance & `4.2★` baseline).
* **STILL TO TEST IN 12-WEEK PILOT:** Teacher logging speed under live classroom conditions (`≤10s`), `≥90%` daily log completion, Week-1 QR parent install rate (`≥75%`), and Week-4 WAP (`≥60%`).

---

### 3.4 3-Minute Final Pitch Script (`3:00`) & 2-Minute Q&A Prep (Deliverable 12)
* **Exact 3:00 Timed Budget (`180s` across 7 active slides in `?mode=3min`):**  
  `Problem (Slide 1 Hook 0:20 + Slide 2 Pain 0:25)` → `Value & MVP (Slide 3 0:25)` → `Market (Slide 5 0:25)` → `Product Demo (Slide 4 0:45)` → `GTM & Economics (Slide 7 0:25)` → `Next Steps & Ask (Slide 8 0:15)` *(Full verbatim script stored in `Final Stage/3_Minute_Pitch_Script.md` and slide `<aside class="notes notes-3min">` drawers).*
* **2-Minute Q&A Prep (Top 7 Jury Questions + Evidence / Test Plan):**
  1. **Why will schools pay `EGP 150/yr` if WhatsApp is free?** → `<0.5%` of `30K+ EGP` tuition buys MoETE Circular 19 bus/pickup audit compliance `[Evidence: Circular No. 19]`, Nov 2026 PDPL child-data safety `[Evidence: PDPL Law 151/2020]`, and cuts unpaid teacher admin hours `[Test: measure teacher minutes saved at Week-4 pilot review]`.
  2. **Will busy KG teachers actually log updates every day?** → Built for `<10-second` 1-tap workflows with white-glove roster import & 1-hr training `[Assumption — test: track % of school days with full 5-pillar logs in pilot; pass threshold ≥90%]`.
  3. **How do you break parents' WhatsApp habit?** → 3-screen Arabic QR onboarding via notebook stickers + Week-1 Gate Ambassadors + Principal WhatsApp-sunset memo + WhatsApp deep-link fallback only for unread critical notices `[Assumption — test: measure ≥75% Wk-1 install & ≥60% Wk-4 WAP]`.
  4. **How are TAM/SAM/SOM calculated?** → Strictly bottom-up from official `2025/2026` MoETE (`1.28M` KG), `Nov 2025` MoSS Census (`1.76M` across `48,225` nurseries), and Colliers (`54%` private Cairo share) `[Evidence]`; `50%` urban filter & Year-3 `225` partner sites (`4.3%` full SAM) are explicit assumptions `[Test: Days 1–60 pilot conversion rate]`.
  5. **What stops Brightwheel, ClassDojo, or Seesaw from beating you?** → Brightwheel (`$36–$120/yr`) hosts on US clouds creating PDPL exposure and lacks EYFS/Arabic RTL; ClassDojo's `$69.99/yr` parent paywall breaches MoETE Decree 420; Seesaw has `3.2★–4.1★` Android issues and no bus/meal ops `[Evidence: store & pricing audit Dec 2026]`.
  6. **Is child data legally compliant today?** → Architecture enforces Egyptian cloud hosting, written Arabic under-15 consent, 6-day deletion right, `72-hr` breach SLA, and DPO governance (`PDPL 151/2020`). **Honest disclosure:** Formal PDPC Sensitive-Data license registration is not yet filed—securing it is Item #2 of our seed ask.
  7. **What does the `EGP 1.0M–1.25M` seed buffer fund?** → Local Egypt cloud setup, PDPC license + outsourced DPO retainer, engineering polish, and 8-school Cairo pilot gate onboarding (`24-month` runway; operating break-even at `21,311` students, EBITDA `+EGP 464K` in Yr 3) `[Evidence: Financial_Model_EGP150_FINAL.docx]`.

---

## Section 04 — Before You Submit (3-Gate Audit)

### Gate 1 — Consistency Chain (Problem → Value → MVP Features → Demo Step)
| Slide 2 Pain | Value Proposition Benefit (`3aml eh`) | Must-Have MVP Pillar | Live MVP Demo Step |
|---|---|---|---|
| Public chat leaks child data (`40+` families) | Verified school-only guardian link & Egypt PDPL consent | **1. School-Code / QR Login + Arabic PDPL** | **Step 1 (8:00 AM):** Code `482910` + PDPL Law `151/2020` gate |
| 7-hour arrival & bus blind spot | Instant `"Safe at School"` & manual bus ETA peace of mind | **2. Attendance & Manual Bus Alerts** | **Step 2 (8:15 AM) & Step 5 (2:30/2:55 PM)** |
| Daily `"Did he eat or nap?"` evening DMs | 5-sec teacher meal/nap buttons sync calm teal chips | **3. One-Tap Meal & Nap Tracker** | **Step 3 (12:45 PM):** Ate Full + 40m Nap + care tags |
| Exam percentages unfair to 4-year-olds | UK EYFS & US `1–4` SBG templates with Drop-Lowest fairness | **4. Core Dynamic Grading Drop-Lowest** | **Step 4 (1:30 PM):** `4/5 ★` + Phonics `3` (`2.80 → 3.25`) |
| Evening chaos across 60+ replies | Single 30-second evening recap dashboard (`EGP 0` parents) | **5. Parent Visual Progress Dashboard** | **Step 6 (5:00 PM):** `96%`, Care, `4.2/5 ★`, Mastery |

### Gate 2 — Business Logic Chain (Market → Model → Launch)
* **Market (`[Evidence]`):** `584,017` Greater Cairo early-years kids (`24.87%` Private KG share, `54%` in Cairo) → `EGP 87.60M` SAM; `378,233` urban-filtered (`EGP 56.73M`).
* **Model (`[Evidence + Model]`):** Priced at `EGP 150/student/yr` (`<0.5%` tuition, `EGP 0` parents per Decree 420), push-first alerts keep COGS at `EGP 24.24/yr` (`83.8%` Unit CM), `4.6-mo` payback, break-even at `21,311` students vs. `25,000` Yr-3 SOM (`+50,000` Primary upsell = `EGP 7.50M` ARR).
* **Launch (`[Assumption — Pilot Tests]`):** Free First-Term Pilot across `8` Cairo campuses (`850` kids), Week-1 Gate Ambassadors + QR stickers solve parent activation (`≥75%` install → `≥60%` Week-4 WAP → `EGP 93K–127.5K` Q1 ARR pipeline).

### Gate 3 — Honesty Master Ledger
| Claim / Figure | Classification | Exact Source or Pilot Validation Test |
|---|---|---|
| `1,283,881` KG + `1,764,881` Nursery kids; `24.87%` Private KG; `54%` Cairo | **Evidence** | MoETE Statistical Summary 2025/2026; MoSS Census Nov 2025; Colliers Report |
| Nov 2026 PDPL Sensitive-Data rules; Nov 2025 Circular 19; Decree 420 | **Evidence** | Egyptian Law No. 151/2020; MoETE Circular No. 19; MoETE Decree No. 420 |
| Brightwheel `$36–120`, ClassDojo `$69.99`, Seesaw `3.2–4.1★` Play | **Evidence** | Public pricing pages, Apple App Store, Google Play & Trustpilot (Dec 2026) |
| Drop-Lowest math (`[3,3,1,4,3]` = `2.80 → 3.25`) | **Evidence** | Live verified JavaScript calculation in `app/js/app.js` |
| `50%` urban nursery filter; `150` KG / `80` nursery avg sizes; `25K` Yr-3 SOM | **Assumption** | Validate campus sizes & digital readiness across `60`-school outreach |
| `40%` demo booking, `33%` pilot close, `≥75%` install, `≥60%` Wk-4 WAP | **Assumption** | Measure weekly across 90-day Greater Cairo pilot funnel |
| `96%` monthly attendance history & `4.2★` monthly cooperation baseline | **Simulated** | Seeded historical baseline in prototype; live per-day taps update today's values |
| Push alerts, WhatsApp `$0.0135` fallback, QR camera & cloud DB sync | **Simulated** | In-browser UI mockups; production backend planned post-seed & PDPC license |
