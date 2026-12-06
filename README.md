# Rafeeq | رفيق — Pitch Deck & Interactive 4-Screen MVP

Zero-build, offline-capable HTML5 + CSS3 + Vanilla JS bundle built for Cairo Play Schools, Kindergartens, and Primary campuses.

## How to Open
- Double-click **`index.html`** in Chrome or Microsoft Edge (`file://` works directly with no local server or build step required).
- Or open **`presentation/index.html`** directly for the 10-slide pitch deck, or **`app/index.html`** for the mobile MVP prototype.

## Pitch Deck Shortcuts (`presentation/index.html`)
- `→` / `↓` / `PageDown` / `Space` / `Enter`: Next slide (also click right 20% edge or swipe)
- `←` / `↑` / `PageUp` / `Backspace`: Previous slide (also click left 20% edge or swipe)
- `Home` / `End`: Jump to Slide 1 or Slide 10
- `N`: Toggle speaker notes drawer
- `O`: Open 10-slide overview thumbnail grid
- `P`: Open synced **Presenter View** popup (`presentation/index.html?presenter`)
- `T`: Start / Pause the 7-minute timer (auto-starts on first navigation)
- `R`: Reset timer
- `H`: Hide / Show bottom-right timer HUD
- `F`: Toggle Fullscreen
- `?`: Show shortcut help overlay
- `Esc`: Close any open modal or the Slide 3 Live Demo overlay

### Export to PDF
1. Open `presentation/index.html` in Chrome or Edge.
2. Press `Ctrl + P`.
3. Choose **Save as PDF**, enable **Background graphics**, set Margins to **None**, and save. Each slide prints cleanly as a 1920×1080 landscape page.

## MVP App Demo Path (`app/index.html`)
1. **Screen 1 (KYC & PDPL):** Enter school code **`482910`** (or click **Scan QR Code from School Card**), check the mandatory Arabic PDPL consent box, and tap **Confirm Consent**.
2. **Screen 2 (Multi-Child Daily Card):** Inspect Ahmed’s KG2 care sheet and toggle his Pickup PIN (`7391`), then switch to **Sara • Primary 3** and tick off her Math homework to reach 100%.
3. **Screen 3 (Broadcasts):** Tap **Confirm Read Receipt** (`تأكيد القراءة`) to log the timestamped receipt, cancel the WhatsApp fallback, and clear the nav unread badge.
4. **Screen 4 (2-Tap Booking):** Pick an available slot (e.g., `10:00 AM`) and tap **Confirm** to view the animated confirmation sheet.
- Use the desktop side panel to jump between screens, toggle **AR / EN** (RTL/LTR mirroring), or **Reset demo**.

## Embed Query Parameters (`app/index.html`)
- `embed=1`: Renders exact `390×844` frameless viewport (used in Slide 3)
- `screen=1..4`: Opens directly on a screen (screens `>1` auto-complete onboarding)
- `child=sara`: Opens Screen 2 on Sara’s Primary 3 view
- `read=1`: Opens Screen 3 with broadcast already confirmed
- `slot=10:00`: Pre-selects the 10:00 AM slot on Screen 4
- `confirmed=1`: Opens Screen 4 with the confirmation bottom sheet displayed
- `lang=en`: Starts in English (`ar` is default)

## How to Rename the Brand
1. Update `BRAND = { en: 'Rafeeq', ar: 'رفيق' }` at the top of `app/js/app.js` and `app/js/i18n.js` (`brand_name`).
2. Update `BRAND = { en: 'Rafeeq', ar: 'رفيق' }` and `CONFIG.contactQR` at the top of `presentation/js/deck.js`.
3. Update `<title>` tags in `index.html`, `app/index.html`, and `presentation/index.html` if desired.
