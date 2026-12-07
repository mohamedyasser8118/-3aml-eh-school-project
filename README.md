# 3aml eh | عامل ايه — Startup Pitch Deck (7:00 & 3:00) & Dual-Role MVP

Zero-build, offline-capable HTML5 + CSS3 + Vanilla JS startup showcase aligned with the ITI Workshop Deliverables (`rules for outcomes/`) and `Final results/` specifications (`Main_Business_Plan`, `Final_Presentation_Outline`, `MVP_User_Journey`, `1_Page_GTM_Plan_FINAL`, `Financial_Model_EGP150_FINAL`, and `Full_8_Slide_Pitch_Deck_Content_FINAL_v3`).

## How to Open
- Double-click **`index.html`** in Chrome or Microsoft Edge (`file://` works directly with no local server or build step).
- Open **`presentation/index.html`** directly for the pitch deck (`?mode=7min` default, or `?mode=3min` for the 3-minute ITI workshop pitch, `#/A1`–`#/A5` for the Q&A Appendix).
- Open **`app/index.html`** directly for the interactive Dual-Role MVP (`?demo=short` for the condensed ~40s pitch walkthrough).

## Dual-Mode Pitch Deck (`presentation/index.html`)
| Mode | Slides Active | Exact Timer | Rehearsal Cues |
|---|---|---|---|
| **Full Startup Pitch (`?mode=7min`)** | Slides `1–8` (`8` slides) | `7:00` (`420s`) | `3:30` Halfway · `6:15` Final 45s |
| **Workshop Pitch (`?mode=3min`)** | Slides `1–5, 7–8` (`7` slides) | `3:00` (`180s`) | `1:30` Halfway · `2:30` Final 30s |
| **Q&A & Workshop Appendix (`A`)** | `A1` Q&A Defense · `A2` BMC · `A3` Phase-1 · `A4` Financials · `A5` Real/Sim | Untimed (`2:00` Q&A) | Press `A` to enter / `Esc` to return |

- **Shortcuts:** `→`/`↓`/`Space`/`Enter` next · `←`/`↑`/`Backspace` prev · `M` toggle `7:00 / 3:00` mode · `A` jump to/from Q&A Appendix (`A1–A5`) · `N` mode-aware speaker notes · `O` grouped overview · `P` synced presenter popup (`?presenter`) · `T`/`R` stopwatch start-pause/reset · `H` add/remove timer · `B` hide/show control bar · `F` fullscreen · `?` rehearsal help · `Esc` return from appendix / close modal.
- **Control Dock:** Sits strictly below the scaled `1920×1080` slide so controls and timer never cover slide content.
- **Export / Backup PDF (`?print=1`):** Open `presentation/index.html?print=1`, press `Ctrl + P`, select **Save as PDF**, enable **Background graphics**, and set Margins to **None** (13 landscape pages: Slides `1–8` + Appendix `A1–A5`). Ready backup saved at `Final Stage/3aml_eh_Pitch_Deck_Backup.pdf`.

## Dual-Role MVP Walkthrough (`app/index.html`) — "A Day in Youssef's Life"
Shows **Ms. Salma's Teacher Portal** (KG1 Butterflies Class) and **Nour's Arabic Parent App** syncing live across the strictly scoped **5 Must-Have MVP pillars** (`8:00 AM → 5:00 PM`):
1. **8:00 AM — KYC & Arabic PDPL Consent:** Enter school code **`482910`** (or click **Scan QR Sticker**), review the 6-day deletion policy, tick explicit under-15 Arabic PDPL consent (Law 151/2020), and tap **Confirm & Enter**.
2. **8:15 AM — Safe at School:** On Ms. Salma's phone, tap **حاضر ✓ (Present)** next to Youssef Ahmed (or any classmate / Mark All Present) → Nour instantly receives `"✓ يوسف وصل المدرسة بأمان – الساعة 8:15 ص"`.
3. **12:45 PM — 1-Tap Meal & Nap Tracker:** Switch between any of the 4 students, tap **Ate Full Meal** + **Napped 40 mins (12:00–12:40 PM)** + care tags / custom note → syncs live to Nour's card.
4. **1:30 PM — Dynamic Grading & Drop-Lowest:** Switch between **American 1–4 SBG** and **UK EYFS (17 ELGs)**, award **4/5 Stars** and **3 (Meeting Target)** in Oral Phonics, toggle **Drop-Lowest**, or click prior score chips (`[3, 3, 1, 4, 3]`) to verify live recalculation between **`2.80` (Approaching)** and **`3.25` (Proficient)**.
5. **2:30–2:55 PM — Manual Bus Milestones:** Tap **Boarded Bus (2:30 PM)** and **Bus Approaching – 10m (2:55 PM)** → updates Nour's 3-step horizontal transit bar live (zero imported GPS hardware).
6. **5:00 PM — 30-Second Visual Progress Dashboard & Day Log:** Shows 4 clickable cards (`96%` Attendance Rate, Daily Care Summary, Monthly Green Smiley Behavioral Trend `4.2/5 ★`, and `3.25 Proficient` Academic Progress) + chronological **Day Log**.
- **Real vs. Simulated Transparency:** Click **Real vs Simulated** (`ⓘ`) on the side rail, slim stage bar, or mobile bar to inspect what runs live in JS versus what is simulated in-browser (alerts/toasts, QR animation, dual-phone sync, seeded baseline history).

### App URL Query Parameters
- `mode=dual|teacher|parent`: Open desktop in Dual or Focus mode (`Focus: Ms. Salma` / `Focus: Nour`)
- `step=1..6`: Jump directly to any time-of-day step (`8:00 AM` through `5:00 PM`)
- `demo=short`: Condensed `~40s` 5-beat Auto-Play (`steps 2→6` @ `6.5s`) tailored for Slide 4 in `3:00` pitch mode
- `stage=1`: Embedded dual-phone stage (used on Slide 4 and Fullscreen Live Demo overlay)
- `embed=1&role=teacher|parent`: Single-phone `390×844` frameless embed
- `lang=en`: Start in English (`ar` default)

## Final Stage Deliverables Folder (`Final Stage/`)
- `Workshop_Deliverables_Pack.md` & `.docx`: Complete 12-deliverable ITI package + Before-You-Submit consistency/logic/honesty ledger (`[Evidence]` vs `[Assumption]`).
- `3_Minute_Pitch_Script.md`: Timed 180-second workshop script + Top-7 Jury Q&A defense sheet.
- `Real_vs_Simulated.md`: Technical breakdown of Real code vs. Simulated mocks vs. 12-week pilot validation tests.
- `Final_Compliance_Checklist.md` & `Rehearsal_Log_Final_Stage.md`: 12-deliverable traceability audit and dual-format timed rehearsal tables.
- `3aml_eh_Pitch_Deck_Backup.pdf`: 13-page landscape offline PDF backup (`1920×1080`).
- `tools/build_docx.py` & `tools/verify.js`: Reproducible DOCX builder and automated QA suite.

## How to Rename the Brand
1. Update `BRAND = { en: '3aml eh', ar: 'عامل ايه' }` at the top of `app/js/app.js` and `app/js/i18n.js` (`brand_name`).
2. Update `BRAND` and `CONFIG.contactQR` at the top of `presentation/js/deck.js`.
