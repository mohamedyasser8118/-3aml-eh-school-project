# Rafeeq | رفيق — 8-Slide Pitch Deck & Dual-Role MVP

Zero-build, offline-capable HTML5 + CSS3 + Vanilla JS startup showcase aligned with the `Final results/` specification (`Main_Business_Plan`, `Final_Presentation_Outline`, and `MVP_User_Journey`).

## How to Open
- Double-click **`index.html`** in Chrome or Microsoft Edge (`file://` works directly with no local server or build step).
- Or open **`presentation/index.html`** directly for the 8-slide 7:00 pitch deck, or **`app/index.html`** for the interactive Dual-Role MVP.

## 8-Slide Pitch Deck Pacing & Shortcuts (`presentation/index.html`)
| Slide | Title | Duration | Cumulative |
|---|---|---|---|
| 1 | The Hook & 60-Second Elevator Pitch | 0:45 | 0:00 – 0:45 |
| 2 | The Problem — Cairo's Early-Childhood Communication Crisis | 0:45 | 0:45 – 1:30 |
| 3 | Our Solution & Disciplined MVP Scope | 0:50 | 1:30 – 2:20 |
| 4 | Live MVP Demo — A Day in Youssef's Life | 1:10 | 2:20 – 3:30 |
| 5 | Market Size — Egypt TAM, SAM & SOM | 0:50 | 3:30 – 4:20 |
| 6 | Competitive Landscape & Our Regulatory Moat | 0:55 | 4:20 – 5:15 |
| 7 | Business Model & Go-to-Market Strategy | 1:00 | 5:15 – 6:15 |
| 8 | SWOT Readiness, Roadmap & The Ask | 0:45 | 6:15 – 7:00 |

- **Shortcuts:** `→`/`↓`/`Space`/`Enter` next · `←`/`↑`/`Backspace` prev · `N` speaker notes · `O` 8-slide overview · `P` synced presenter popup (`?presenter`) · `T`/`R` timer start-pause/reset · `H` add/remove timer · `B` hide/show control bar · `F` fullscreen · `?` rehearsal help · `Esc` close overlay.
- **Control Dock:** Sits strictly below the scaled slide so the timer and buttons never cover any slide content; use **Remove Timer / Add Timer** or **Hide Bar (B)** anytime.
- **Export to PDF:** Open `presentation/index.html`, press `Ctrl + P`, select **Save as PDF**, enable **Background graphics**, and set Margins to **None** (8 landscape `1920×1080` pages).

## Dual-Role MVP Walkthrough (`app/index.html`) — "A Day in Youssef's Life"
Shows **Ms. Salma's Teacher Portal** (KG1 Butterflies Class) and **Nour's Arabic Parent App** syncing in real time across the 5 Must-Have MVP features:
1. **8:00 AM — KYC & Arabic PDPL Consent:** Enter school code **`482910`** (or click **Scan QR Sticker**) on Nour's phone, tick the under-15 Arabic PDPL consent box (Law 151/2020), and tap **Confirm & Enter**.
2. **8:15 AM — Safe at School:** On Ms. Salma's phone, tap **حاضر ✓ (Present)** next to Youssef Ahmed → Nour instantly receives `"✓ يوسف وصل المدرسة بأمان – الساعة 8:15 ص"`.
3. **12:45 PM — 1-Tap Meal & Nap Tracker:** Tap **Ate Full Meal** and **Napped 40 mins (12:00–12:40 PM)** → Calm Teal chips light up on Nour's card.
4. **1:30 PM — Dynamic Grading & Drop-Lowest:** Award **4/5 Stars** and **3 (Meeting Target)** in Oral Phonics; toggle **Drop-Lowest** ON/OFF to watch `[3, 3, 1, 4, 3]` recalculate live between **`2.80` (Approaching)** and **`3.25` (Proficient)**. Switch between **American 1–4 SBG** and **UK EYFS**.
5. **2:30–2:55 PM — Manual Bus Milestones:** Tap **Boarded Bus (2:30 PM)** and **Bus Approaching – 10m (2:55 PM)** → updates Nour's 3-step horizontal transit bar live.
6. **5:00 PM — 30-Second Visual Progress Dashboard:** Shows all 4 cards (`96%` Attendance Rate, Daily Care Summary, Monthly Green Smiley Behavioral Trend `4.2/5 ★`, and `3.25 Proficient` Academic Progress).

### App URL Query Parameters
- **View Modes & Full Interactivity:** Use the side control rail to switch between **Dual Phones**, **Focus: Ms. Salma**, or **Focus: Nour**, step through the 6-milestone Day Checklist (`Next Step ▶` or `Auto-Play Full Day`), toggle any classmate's attendance, add quick care tags/notes, click prior grading chips to test Drop-Lowest live, and tap any 5:00 PM Progress Dashboard card or **Day Log** event.
- `stage=1`: Embedded dual-phone stage (used on Slide 4 and Fullscreen Live Demo overlay)
- `mode=dual|teacher|parent`: Open desktop directly in Dual or Focus mode
- `step=1..6`: Jump directly to any time-of-day step (`8:00 AM` through `5:00 PM`)
- `embed=1&role=teacher|parent`: Single-phone `390×844` frameless embed
- `lang=en`: Start in English (`ar` default)

## How to Rename the Brand
1. Update `BRAND = { en: 'Rafeeq', ar: 'رفيق' }` at the top of `app/js/app.js` and `app/js/i18n.js` (`brand_name`).
2. Update `BRAND` and `CONFIG.contactQR` at the top of `presentation/js/deck.js`.
