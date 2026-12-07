# 3aml eh (عامل ايه) — MVP Honesty Sheet: Real vs. Simulated
**Document Purpose:** Satisfies the ITI Workshop Rule *"Demonstrate one flow well — explain what is functional (Real), what is simulated, and what still needs to be tested."*  
**Strict MVP Scope Guardrail:** Strictly builds the **5 Must-Have Pillars** only. Phase 2 (`#Behavior` Issue Tags, Live Matron GPS, Drag-and-Drop Builder) and Phase 3 (`Photo Gallery`, `AI FAQ`, `InstaPay`) are intentionally excluded from the prototype UI.

---

## 1. Core End-to-End User Flow (`8:00 AM → 5:00 PM`)
1. **8:00 AM — Onboarding:** Nour enters `482910` (or simulates QR scan), reviews the 6-working-day deletion privacy policy, toggles under-15 Arabic PDPL consent (`Law 151/2020`), and links to Youssef (`KG1 Butterflies`).
2. **8:15 AM — Safe Arrival:** Ms. Salma taps `حاضر ✓` (Present) for Youssef (or marks all 4 classmates present); Nour's phone triggers the instant `"Safe at School"` alert banner and logs `8:15 AM`.
3. **12:45 PM — 5-Sec Care Log:** Ms. Salma selects any student pill, taps `Ate Full Meal` + `40m Nap`, toggles quick care tags (`Hydrated ✓`, `Happy & Engaged`), or saves a custom teacher note.
4. **1:30 PM — Dynamic Grading Engine:** Ms. Salma switches between `American 1–4 SBG` and `UK EYFS (17 ELGs)`, taps `4/5 Stars` + Oral Phonics `3`, and toggles **Drop-Lowest** (`[3, 3, 1, 4, 3]` recalculates live between `2.80 Approaching` and `3.25 Proficient`).
5. **2:30 – 2:55 PM — Manual Bus Milestones:** Ms. Salma advances `Boarded Bus (2:30 PM)` → `Bus Approaching – 10m (2:55 PM)` → `Arrived Home Safely` with zero imported GPS hardware.
6. **5:00 PM — Progress Dashboard & Day Log:** Ms. Salma ends her workday cleanly (`0` evening WhatsApp DMs); Nour views the 4 clickable Progress Dashboard cards (`96%`, Care Summary, `4.2/5 ★` Behavioral Trend, `3.25 Proficient`) and chronological Day Log.

---

## 2. What is REAL vs. What is SIMULATED vs. What Still Needs Testing

| Component | Status | Exact Technical Behavior in `app/` | Production Path / Pilot Test |
|---|---|---|---|
| **School-Code KYC Gate (`482910`) & PDPL Button Lock** | **REAL** | Live digit input/paste validation rejects wrong codes and keeps `Confirm & Enter` disabled until both `482910` and explicit PDPL consent are checked. | Replace hardcoded `482910` with multi-tenant PostgreSQL school-code verification. |
| **4-Student Roster, Meal, Nap, Care Tags & Notes** | **REAL** | Full interactive state across Youssef, Laila, Omar, and Mariam (`present/late/absent`, `full/half/none`, `40m/20m/none`, tags, custom text note). | Persist daily logs in Egypt-hosted encrypted cloud storage. |
| **Dynamic Grading & Drop-Lowest Engine** | **REAL** | `computeGradeMetrics()` dynamically finds the true minimum across `[priorScores..., phonicsScore]`, strikes out the lowest chip, and computes raw vs. dropped averages, star averages, and mastery % live. | Export audit-ready term reports for UK EYFS `17 ELGs` and US `1–4 SBG`. |
| **Manual Bus Milestones, 5 PM Cards & Day Log** | **REAL** | State-machine transitions sync teacher milestones to Nour's 3-step transit bar, 4 clickable dashboard detail sheets, and timestamped Day Log badges. | Backed by server timestamps & circular-19 inspection export PDF. |
| **AR/EN Bilingual Mirroring & Focus Views** | **REAL** | Instant `dir="rtl"` / `dir="ltr"` swap across `196+` paired i18n keys plus Dual / Focus Teacher / Focus Parent / Condensed `40s` (`?demo=short`) modes. | Validated in usability testing with Cairo mothers & KG teachers. |
| **Push Notifications & WhatsApp/SMS Fallback** | **SIMULATED** | Rendered as in-browser alert banners and toast overlays (`محاكاة / Simulated` badge); no live APNs/FCM server or `$0.0135` WhatsApp API call fires. | Test push opt-in rate (`≥75%` Wk 1) & measure unread fallback trigger rate (`<10%`) in pilot. |
| **QR Camera Sticker Scan** | **SIMULATED** | Displays an animated viewfinder overlay (`كاميرا محاكاة / Simulated QR`) and auto-fills `482910` after `1.0s` without calling `navigator.mediaDevices.getUserMedia`. | Deploy real WebRTC / native camera QR decoder during Gate Ambassador onboarding. |
| **Dual-Phone Cloud Sync** | **SIMULATED** | Both phones share live in-browser JavaScript state with an animated sync pulse (`Browser Sim`) rather than WebSockets / REST API calls. | Build REST + WebSocket push pipeline hosted inside Egypt. |
| **30-Day Historical Baseline (`96%`, `4.2★`) & Seed Data** | **SIMULATED** | `23/24 days` monthly attendance and `[4,5,4,4]` prior star weeks + `[3,3,1,4]` prior phonics scores are pre-seeded so Drop-Lowest & trends show immediately. | Accumulate real student history over the 12-week pilot. |
| **PDPC Sensitive-Data License & Egypt Hosting** | **TARGET / ASK** | Consent copy & 6-working-day deletion UI follow Law `151/2020`, but live Egyptian cloud servers and PDPC filing remain pending funding (`EGP 1.0M–1.25M` buffer). | **Test / Milestone:** Retain outsourced DPO & file PDPC Sensitive-Data application pre-scale. |
