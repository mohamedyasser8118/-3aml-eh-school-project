(function () {
  'use strict';

  var BRAND = { en: 'Rafeeq', ar: 'رفيق' };

  var SLOTS_BY_DAY = {
    mon: ['09:30', '10:00', '11:15', '13:30'],
    tue: ['09:00', '10:30', '12:00', '13:15'],
    wed: ['09:30', '10:15', '11:00', '12:45']
  };

  function createInitialState() {
    return {
      screen: 1,
      lang: 'ar',
      code: '',
      consent: { data: false, photos: false, whatsapp: true },
      consentTime: '',
      pinVisible: true,
      child: 'ahmed',
      hw: { arabic: true, math: false },
      childView: false,
      read: false,
      readTime: '',
      filter: 'ahmed',
      booking: {
        child: 'ahmed',
        format: 'phone',
        day: 'mon',
        slot: null,
        topic: null,
        confirmed: false
      },
      booked: {
        mon: ['11:15'],
        tue: ['10:30'],
        wed: ['09:30']
      }
    };
  }

  var state = createInitialState();
  var qrTimer = null;

  function t(key) {
    var dict = window.I18N && window.I18N[state.lang] ? window.I18N[state.lang] : {};
    return dict[key] !== undefined ? dict[key] : key;
  }

  function formatNowTime(lang) {
    var now = new Date();
    var h = now.getHours();
    var m = String(now.getMinutes()).padStart(2, '0');
    var isPM = h >= 12;
    var h12 = h % 12 || 12;
    if (lang === 'en') {
      return h12 + ':' + m + ' ' + (isPM ? 'PM' : 'AM');
    }
    return h12 + ':' + m + ' ' + (isPM ? 'م' : 'ص');
  }

  function formatSlotLabel(slot24, lang) {
    var parts = slot24.split(':');
    var h = parseInt(parts[0], 10);
    var m = parts[1];
    var isPM = h >= 12;
    var h12 = h % 12 || 12;
    var hStr = lang === 'ar' ? String(h12).padStart(2, '0') : String(h12);
    if (lang === 'en') {
      return hStr + ':' + m + ' ' + (isPM ? 'PM' : 'AM');
    }
    return hStr + ':' + m + ' ' + (isPM ? 'م' : 'ص');
  }

  function avatarHtml(file, initialAr, initialEn, cls) {
    var initial = state.lang === 'en' ? initialEn : initialAr;
    return (
      '<span class="avatar-wrap">' +
        '<img class="' + (cls || 'avatar-img') + '" src="../assets/img/' + file + '" alt="' + initial + '" ' +
        'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-flex\';">' +
        '<span class="avatar-fallback" style="display:none">' + initial + '</span>' +
      '</span>'
    );
  }

  function applyQueryParams() {
    var params = new URLSearchParams(window.location.search);
    if (params.get('embed') === '1') {
      document.documentElement.classList.add('is-embed');
      document.body.classList.add('is-embed');
    }
    if (params.get('lang') === 'en') {
      state.lang = 'en';
    }
    var scr = parseInt(params.get('screen'), 10);
    if (scr >= 1 && scr <= 4) {
      state.screen = scr;
      if (scr > 1) {
        state.code = '482910';
        state.consent.data = true;
        state.consentTime = formatNowTime(state.lang);
      }
    }
    if (params.get('child') === 'sara') {
      state.child = 'sara';
    }
    if (params.get('read') === '1') {
      state.read = true;
      state.readTime = formatNowTime(state.lang);
    }
    var slotParam = params.get('slot');
    if (slotParam && SLOTS_BY_DAY.mon.indexOf(slotParam) !== -1) {
      state.booking.slot = slotParam;
    }
    if (params.get('confirmed') === '1') {
      if (!state.booking.slot) state.booking.slot = '10:00';
      state.booking.confirmed = true;
      if (state.booked[state.booking.day].indexOf(state.booking.slot) === -1) {
        state.booked[state.booking.day].push(state.booking.slot);
      }
    }
  }

  function syncBrandAndChrome() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-brand]').forEach(function (el) {
      el.textContent = BRAND[state.lang];
    });

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    var statusTime = document.getElementById('statusTime');
    if (statusTime) {
      var d = new Date();
      var h = d.getHours() % 12 || 12;
      var m = String(d.getMinutes()).padStart(2, '0');
      statusTime.textContent = h + ':' + m;
    }

    var badge = document.getElementById('navBadge');
    if (badge) {
      badge.textContent = state.read ? '0' : '1';
      badge.classList.toggle('is-zero', state.read);
    }

    var bottomNav = document.getElementById('bottomNav');
    if (bottomNav) {
      bottomNav.classList.toggle('is-hidden', state.screen === 1);
      bottomNav.querySelectorAll('.nav-tab').forEach(function (tab) {
        var tabScreen = parseInt(tab.getAttribute('data-screen'), 10);
        tab.classList.toggle('is-active', tabScreen === state.screen);
      });
    }

    document.querySelectorAll('.panel-step').forEach(function (btn) {
      var s = parseInt(btn.getAttribute('data-screen'), 10);
      btn.classList.toggle('is-active', s === state.screen);
    });
  }

  function renderScreen1() {
    var codeValid = state.code === '482910';
    var canSubmit = codeValid && state.consent.data;
    var digits = (state.code + '      ').slice(0, 6).split('');

    return (
      '<div class="s1-topbar">' +
        '<div class="s1-step-group">' +
          '<div class="dots-row"><span class="dot-step"></span><span class="dot-step is-muted"></span><span class="dot-step is-muted"></span></div>' +
          '<span class="s1-step-label">' + t('s1_step') + '</span>' +
        '</div>' +
        '<button type="button" class="lang-pill-btn" data-action="toggle-lang">' + t('s1_lang_pill') + '</button>' +
      '</div>' +

      '<div class="s1-hero">' +
        '<div class="s1-shield-badge"><i data-lucide="shield-check"></i></div>' +
        '<h1>' + t('s1_title') + '</h1>' +
        '<p>' + t('s1_subtitle') + '</p>' +
      '</div>' +

      '<div class="card">' +
        '<label class="field-label">' + t('s1_code_label') + '</label>' +
        '<div class="code-slots" id="codeSlots" dir="ltr">' +
          digits.map(function (ch, idx) {
            var val = ch.trim();
            var ph = '482910'[idx];
            return '<input type="text" inputmode="numeric" maxlength="1" class="code-digit' + (codeValid ? ' is-valid' : '') + '" ' +
              'data-code-idx="' + idx + '" value="' + val + '" placeholder="' + ph + '" aria-label="Digit ' + (idx + 1) + '">';
          }).join('') +
        '</div>' +
        '<div class="code-error-msg" id="codeErrorMsg">' + t('s1_code_invalid') + '</div>' +

        '<button type="button" class="btn-outline" data-action="open-qr" style="margin-top:6px;">' +
          '<i data-lucide="camera"></i>' +
          '<span>' + t('s1_scan_qr') + '</span>' +
        '</button>' +

        '<div style="margin-top:12px;">' +
          '<label class="field-label" for="phoneInput">' + t('s1_phone_label') + '</label>' +
          '<div class="phone-input-wrap" dir="ltr">' +
            '<i data-lucide="smartphone" style="width:18px;height:18px;color:#64748B;flex-shrink:0;"></i>' +
            '<input id="phoneInput" type="tel" value="+20 100 412 8890" />' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="verified-preview' + (codeValid ? ' is-open' : '') + '" id="verifiedPreview">' +
        '<div class="verified-banner">' +
          '<div class="verified-head"><i data-lucide="circle-check"></i><span>' + t('s1_verified_badge') + '</span></div>' +
          '<div class="verified-school">' + t('s1_school_name') + '</div>' +
          '<div class="verified-chips">' +
            '<span class="child-link-chip">' + avatarHtml('ahmed.jpg', 'أ', 'A', 'avatar-img') + '<span>' + t('s1_ahmed_chip') + '</span></span>' +
            '<span class="child-link-chip">' + avatarHtml('sara.jpg', 'س', 'S', 'avatar-img') + '<span>' + t('s1_sara_chip') + '</span></span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="pdpl-card">' +
        '<div class="pdpl-head"><i data-lucide="lock"></i><span>' + t('s1_pdpl_header') + '</span></div>' +

        '<div class="consent-row' + (state.consent.data ? ' is-checked' : '') + '" role="checkbox" aria-checked="' + state.consent.data + '" tabindex="0" data-action="toggle-consent" data-key="data">' +
          '<span class="consent-box"><i data-lucide="check"></i></span>' +
          '<span>' + t('s1_consent_1') + '</span>' +
        '</div>' +
        '<div class="consent-timestamp' + (state.consent.data ? ' is-visible' : '') + '" id="consentTs">' +
          t('s1_consent_timestamp_prefix') + ' ' + (state.consentTime || formatNowTime(state.lang)) +
        '</div>' +

        '<div class="consent-row' + (state.consent.photos ? ' is-checked' : '') + '" role="checkbox" aria-checked="' + state.consent.photos + '" tabindex="0" data-action="toggle-consent" data-key="photos">' +
          '<span class="consent-box"><i data-lucide="check"></i></span>' +
          '<span>' + t('s1_consent_2') + '</span>' +
        '</div>' +

        '<div class="consent-row' + (state.consent.whatsapp ? ' is-checked' : '') + '" role="checkbox" aria-checked="' + state.consent.whatsapp + '" tabindex="0" data-action="toggle-consent" data-key="whatsapp">' +
          '<span class="consent-box"><i data-lucide="check"></i></span>' +
          '<span>' + t('s1_consent_3') + '</span>' +
        '</div>' +

        '<button type="button" class="privacy-link-btn" data-action="open-privacy">' + t('s1_privacy_link') + '</button>' +
      '</div>' +

      '<div class="sticky-cta-wrap">' +
        '<button type="button" class="btn-primary" id="s1SubmitBtn" data-action="submit-s1"' + (canSubmit ? '' : ' disabled') + '>' +
          t('s1_cta') +
        '</button>' +
      '</div>'
    );
  }

  function renderScreen2() {
    var isAhmed = state.child === 'ahmed';
    var saraPending = !state.hw.math;
    var hwDoneCount = (state.hw.arabic ? 1 : 0) + (state.hw.math ? 1 : 0);
    var allHwDone = hwDoneCount === 2;

    return (
      '<div class="s2-header">' +
        '<div class="s2-greeting-wrap">' +
          avatarHtml('mona.jpg', 'م', 'M', 'avatar-img') +
          '<div>' +
            '<div class="s2-greeting">' + t('s2_greeting') + '</div>' +
            '<div class="s2-date">' + t('s2_date') + '</div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="lang-pill-btn" data-action="toggle-lang">' + (state.lang === 'ar' ? 'EN' : 'عربي') + '</button>' +
      '</div>' +

      '<div class="sibling-switcher">' +
        '<button type="button" class="sibling-pill' + (isAhmed ? ' is-active' : '') + '" data-action="switch-child" data-child="ahmed">' +
          avatarHtml('ahmed.jpg', 'أ', 'A', 'avatar-img') +
          '<span>' + t('s2_pill_ahmed') + '</span>' +
        '</button>' +
        '<button type="button" class="sibling-pill' + (!isAhmed ? ' is-active' : '') + '" data-action="switch-child" data-child="sara">' +
          avatarHtml('sara.jpg', 'س', 'S', 'avatar-img') +
          '<span>' + t('s2_pill_sara') + '</span>' +
          '<span class="pending-dot' + (saraPending ? '' : ' is-hidden') + '" id="saraPendingDot"></span>' +
        '</button>' +
      '</div>' +

      '<div class="child-view-panel' + (isAhmed ? '' : ' is-hidden') + '" id="childPanelAhmed">' +
        '<h2 class="section-heading">' + t('s2_ahmed_title') + '</h2>' +

        '<div class="safety-strip">' +
          '<div class="safety-strip-main"><i data-lucide="bus"></i><span>' + t('s2_bus_safe') + '</span></div>' +
          '<button type="button" class="pin-pill-btn" id="pinToggleBtn" data-action="toggle-pin" title="' + t('s2_pin_tap_hint') + '">' +
            t('s2_pin_label') + ' <span id="pinValue">' + (state.pinVisible ? '7391' : '••••') + '</span>' +
          '</button>' +
        '</div>' +

        '<div class="care-grid">' +
          '<div class="care-card">' +
            '<div class="care-icon"><i data-lucide="utensils"></i></div>' +
            '<div class="care-label">' + t('s2_care_meals_label') + '</div>' +
            '<div class="care-val">' + t('s2_care_meals_val') + '</div>' +
          '</div>' +
          '<div class="care-card">' +
            '<div class="care-icon"><i data-lucide="moon"></i></div>' +
            '<div class="care-label">' + t('s2_care_nap_label') + '</div>' +
            '<div class="care-val">' + t('s2_care_nap_val') + '</div>' +
          '</div>' +
          '<div class="care-card">' +
            '<div class="care-icon"><i data-lucide="sun"></i></div>' +
            '<div class="care-label">' + t('s2_care_mood_label') + '</div>' +
            '<div class="care-val">' + t('s2_care_mood_val') + '</div>' +
          '</div>' +
        '</div>' +

        '<div class="card phonics-card">' +
          '<div class="phonics-head"><i data-lucide="book-open"></i><span>' + t('s2_phonics_title') + '</span></div>' +
          '<p class="phonics-body">' + t('s2_phonics_body') + '</p>' +
        '</div>' +

        '<div class="tomorrow-chip">' +
          '<div class="tomorrow-left"><i data-lucide="backpack"></i><span>' + t('s2_tomorrow_item') + '</span></div>' +
          '<button type="button" class="inline-link-btn" data-action="go-broadcast">' + t('s2_view_broadcast') + '</button>' +
        '</div>' +

        '<div class="card footer-action-card">' +
          '<span>' + t('s2_question_hoda') + '</span>' +
          '<button type="button" class="teal-link-pill" data-action="go-booking">' + t('s2_book_2taps') + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="child-view-panel' + (!isAhmed ? '' : ' is-hidden') + '" id="childPanelSara">' +
        '<h2 class="section-heading">' + t('s2_sara_title') + '</h2>' +

        '<div class="card hw-progress-card">' +
          '<div class="hw-progress-text' + (allHwDone ? ' is-complete' : '') + '" id="hwProgressText">' +
            (allHwDone ? t('s2_hw_progress_2') : t('s2_hw_progress_1')) +
          '</div>' +
          '<div class="hw-bar-track">' +
            '<div class="hw-bar-fill' + (allHwDone ? ' is-full' : '') + '" id="hwBarFill"></div>' +
          '</div>' +
        '</div>' +

        '<div class="hw-list">' +
          '<button type="button" class="hw-item is-done" data-action="toggle-hw" data-hw="arabic">' +
            '<span class="hw-check"><i data-lucide="check"></i></span>' +
            '<span class="hw-content">' +
              '<div class="hw-title">' + t('s2_hw_arabic') + '</div>' +
              '<span class="hw-badge done">' + t('s2_hw_done_badge') + '</span>' +
            '</span>' +
          '</button>' +

          '<button type="button" class="hw-item' + (state.hw.math ? ' is-done' : '') + '" id="hwMathItem" data-action="toggle-hw" data-hw="math">' +
            '<span class="hw-check"><i data-lucide="check"></i></span>' +
            '<span class="hw-content">' +
              '<div class="hw-title">' + t('s2_hw_math') + '</div>' +
              '<span class="hw-badge ' + (state.hw.math ? 'done' : 'due') + '" id="hwMathBadge">' +
                (state.hw.math ? t('s2_hw_done_badge') : t('s2_hw_due_badge')) +
              '</span>' +
            '</span>' +
          '</button>' +
        '</div>' +

        '<div class="card schedule-strip">' +
          '<div class="phonics-head" style="margin-bottom:0;"><i data-lucide="calendar-days"></i><span>' + t('s2_schedule_title') + '</span></div>' +
          '<div class="schedule-chips">' +
            '<span class="sched-chip">' + t('s2_sched_math') + '</span>' +
            '<span class="sched-chip">' + t('s2_sched_science') + '</span>' +
            '<span class="sched-chip highlight">' + t('s2_sched_pe') + '</span>' +
          '</div>' +
        '</div>' +

        '<div class="card child-view-card">' +
          '<div class="child-view-info"><i data-lucide="eye"></i><span>' + t('s2_child_view') + '</span></div>' +
          '<button type="button" class="toggle-switch' + (state.childView ? ' is-on' : '') + '" id="childViewSwitch" role="switch" aria-checked="' + state.childView + '" data-action="toggle-child-view"></button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderScreen3() {
    var f = state.filter;
    var showPinned = f === 'all' || f === 'ahmed';
    var showPrev = f === 'all' || f === 'ahmed';
    var showSaraEmpty = f === 'sara';
    var readTimeStr = state.readTime || formatNowTime(state.lang);

    return (
      '<h2 class="s3-title">' + t('s3_title') + '</h2>' +
      '<div class="filter-row">' +
        '<button type="button" class="filter-chip' + (f === 'all' ? ' is-active' : '') + '" data-action="filter-bc" data-filter="all">' + t('s3_filter_all') + '</button>' +
        '<button type="button" class="filter-chip' + (f === 'ahmed' ? ' is-active' : '') + '" data-action="filter-bc" data-filter="ahmed">' + t('s3_filter_ahmed') + '</button>' +
        '<button type="button" class="filter-chip' + (f === 'sara' ? ' is-active' : '') + '" data-action="filter-bc" data-filter="sara">' + t('s3_filter_sara') + '</button>' +
      '</div>' +

      (showPinned ? (
        '<div class="broadcast-card' + (state.read ? ' is-read' : '') + '" id="pinnedBroadcast">' +
          '<div class="bc-meta">' +
            '<span class="bc-tag">' + t('s3_tag_kg2') + '</span>' +
            '<span class="bc-time">' + t('s3_time_today') + '</span>' +
          '</div>' +
          '<div class="bc-sender">' + t('s3_sender_hoda') + '</div>' +

          '<div class="bc-status-pill' + (state.read ? ' is-canceled' : '') + '" id="bcStatusPill">' +
            '<i data-lucide="' + (state.read ? 'check-check' : 'clock') + '"></i>' +
            '<span id="bcStatusText">' + (state.read ? t('s3_whatsapp_canceled') : t('s3_status_awaiting')) + '</span>' +
          '</div>' +

          '<h3 class="bc-headline">' + t('s3_headline_1') + '</h3>' +
          '<ul class="bc-bullets">' +
            '<li>' + t('s3_body_1_a') + '</li>' +
            '<li>' + t('s3_body_1_b') + '</li>' +
            '<li>' + t('s3_body_1_c') + '</li>' +
          '</ul>' +

          '<div class="anti-chaos-strip"><i data-lucide="lock"></i><span>' + t('s3_anti_chaos') + '</span></div>' +

          '<div id="bcActionZone">' +
            (state.read
              ? '<div class="read-registered-pill"><i data-lucide="check-check"></i><span>' + t('s3_read_registered') + ' – ' + readTimeStr + '</span></div>' +
                '<button type="button" class="ask-teacher-link" data-action="go-booking">' + t('s3_ask_teacher_link') + '</button>'
              : '<button type="button" class="btn-teal" data-action="confirm-read"><i data-lucide="check-check"></i><span>' + t('s3_confirm_btn') + '</span></button>'
            ) +
          '</div>' +
        '</div>'
      ) : '') +

      (showPrev ? (
        '<div class="prev-card">' +
          '<div class="prev-top">' +
            '<span class="prev-badge">' + t('s3_prev_read_badge') + '</span>' +
            '<span class="bc-time">' + t('s3_prev_sender') + ' • ' + t('s3_prev_time') + '</span>' +
          '</div>' +
          '<div class="prev-title">' + t('s3_prev_title') + '</div>' +
          '<p class="prev-body">' + t('s3_prev_body') + '</p>' +
        '</div>'
      ) : '') +

      (showSaraEmpty ? (
        '<div class="card" style="text-align:center;color:var(--muted);padding:28px 16px;font-weight:700;">' +
          t('s3_sara_empty') +
        '</div>'
      ) : '')
    );
  }

  function getFormatShortLabel(fmt) {
    if (fmt === 'campus') return t('s4_fmt_campus');
    if (fmt === 'video') return t('s4_fmt_video');
    return t('s4_fmt_phone_short');
  }

  function getDayShortLabel(day) {
    return t('s4_day_' + day);
  }

  function getS4CtaText() {
    if (!state.booking.slot) return t('s4_cta_idle');
    var dayShort = getDayShortLabel(state.booking.day).split(' ')[0];
    var timeLbl = formatSlotLabel(state.booking.slot, state.lang);
    var fmtLbl = getFormatShortLabel(state.booking.format);
    if (state.lang === 'en') {
      return t('s4_cta_selected_prefix') + ' ' + dayShort + ' ' + timeLbl + ' (' + fmtLbl + ')';
    }
    return t('s4_cta_selected_prefix') + ' ' + dayShort + ' ' + timeLbl + ' (' + fmtLbl + ')';
  }

  function renderScreen4() {
    var b = state.booking;
    var isAhmed = b.child === 'ahmed';
    var teacherName = isAhmed ? t('s4_teacher_ahmed_name') : t('s4_teacher_sara_name');
    var teacherRole = isAhmed ? t('s4_teacher_ahmed_role') : t('s4_teacher_sara_role');
    var daySlots = SLOTS_BY_DAY[b.day] || SLOTS_BY_DAY.mon;
    var bookedForDay = state.booked[b.day] || [];

    return (
      '<div class="s4-header">' +
        '<h2>' + t('s4_title') + '</h2>' +
        '<p>' + t('s4_subtitle') + '</p>' +
      '</div>' +

      '<div class="card" style="margin-bottom:12px;">' +
        '<button type="button" class="child-dropdown-btn" data-action="toggle-booking-child">' +
          '<span>' + (isAhmed ? t('s4_child_ahmed') : t('s4_child_sara')) + '</span>' +
          '<i data-lucide="chevron-down"></i>' +
        '</button>' +

        '<div class="teacher-row">' +
          avatarHtml('hoda.jpg', 'ه', 'H', 'avatar-img') +
          '<div>' +
            '<div class="teacher-name">' + teacherName + '</div>' +
            '<div class="teacher-role">' + teacherRole + '</div>' +
            '<div class="avail-tag"><span class="avail-dot"></span><span>' + t('s4_slots_open') + '</span></div>' +
          '</div>' +
        '</div>' +

        '<div class="format-pills">' +
          '<button type="button" class="format-pill' + (b.format === 'phone' ? ' is-active' : '') + '" data-action="set-format" data-fmt="phone">' +
            '<i data-lucide="phone"></i><span>' + t('s4_fmt_phone') + '</span>' +
          '</button>' +
          '<button type="button" class="format-pill' + (b.format === 'campus' ? ' is-active' : '') + '" data-action="set-format" data-fmt="campus">' +
            '<i data-lucide="school"></i><span>' + t('s4_fmt_campus') + '</span>' +
          '</button>' +
          '<button type="button" class="format-pill' + (b.format === 'video' ? ' is-active' : '') + '" data-action="set-format" data-fmt="video">' +
            '<i data-lucide="video"></i><span>' + t('s4_fmt_video') + '</span>' +
          '</button>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="field-label" style="margin-bottom:2px;">' + t('s4_step2_label') + '</div>' +
        '<div class="day-strip">' +
          ['mon', 'tue', 'wed'].map(function (d) {
            return '<button type="button" class="day-pill' + (b.day === d ? ' is-active' : '') + '" data-action="set-day" data-day="' + d + '">' + t('s4_day_' + d) + '</button>';
          }).join('') +
        '</div>' +

        '<div class="slots-grid">' +
          daySlots.map(function (slot) {
            var isBooked = bookedForDay.indexOf(slot) !== -1;
            var isSel = b.slot === slot && !isBooked;
            var label = formatSlotLabel(slot, state.lang);
            return (
              '<button type="button" class="slot-btn' + (isBooked ? ' is-booked' : '') + (isSel ? ' is-selected' : '') + '" ' +
                (isBooked ? 'disabled' : 'data-action="pick-slot" data-slot="' + slot + '"') + '>' +
                (isSel ? '<i data-lucide="check" style="width:17px;height:17px;"></i>' : '') +
                '<span>' + label + (isBooked ? ' (' + t('s4_booked_label') + ')' : '') + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>' +

        '<div class="field-label" style="margin-bottom:4px;">' + t('s4_topics_label') + '</div>' +
        '<div class="topic-chips">' +
          ['phonics', 'bus', 'behavior', 'other'].map(function (tp) {
            return '<button type="button" class="topic-chip' + (b.topic === tp ? ' is-active' : '') + '" data-action="pick-topic" data-topic="' + tp + '">' + t('s4_topic_' + tp) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="sticky-cta-wrap">' +
        '<button type="button" class="btn-primary" id="s4ConfirmBtn" data-action="confirm-booking"' + (b.slot ? '' : ' disabled') + '>' +
          getS4CtaText() +
        '</button>' +
      '</div>'
    );
  }

  function renderScreen(n) {
    var el = document.getElementById('screen-' + n);
    if (!el) return;
    if (n === 1) el.innerHTML = renderScreen1();
    if (n === 2) el.innerHTML = renderScreen2();
    if (n === 3) el.innerHTML = renderScreen3();
    if (n === 4) el.innerHTML = renderScreen4();
    if (window.lucide) window.lucide.createIcons();
  }

  function renderAllScreens() {
    renderScreen(1);
    renderScreen(2);
    renderScreen(3);
    renderScreen(4);
    syncBrandAndChrome();
  }

  function goToScreen(n) {
    state.screen = n;
    document.querySelectorAll('.screen').forEach(function (sec) {
      sec.classList.toggle('is-active', parseInt(sec.getAttribute('data-screen'), 10) === n);
    });
    renderScreen(n);
    syncBrandAndChrome();
  }

  function showToast(msg) {
    var host = document.getElementById('toastHost');
    if (!host) return;
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(function () {
      el.remove();
    }, 2400);
  }

  function openSheet(html) {
    var backdrop = document.getElementById('sheetBackdrop');
    var sheet = document.getElementById('bottomSheet');
    if (!backdrop || !sheet) return;
    sheet.innerHTML = '<div class="sheet-handle"></div>' + html;
    backdrop.classList.add('is-open');
    if (window.lucide) window.lucide.createIcons();
  }

  function closeSheet() {
    var backdrop = document.getElementById('sheetBackdrop');
    if (backdrop) backdrop.classList.remove('is-open');
  }

  function openBookingConfirmedSheet() {
    var b = state.booking;
    var isAhmed = b.child === 'ahmed';
    var childLabel = isAhmed ? t('s4_child_ahmed') : t('s4_child_sara');
    var teacherLabel = isAhmed ? t('s4_teacher_ahmed_name') : t('s4_teacher_sara_name');
    var dateTimeLabel = t('s4_day_' + b.day) + ' – ' + formatSlotLabel(b.slot || '10:00', state.lang) + ' ' + t('s4_summary_duration');
    var methodLabel = getFormatShortLabel(b.format);

    openSheet(
      '<svg class="confirm-svg" viewBox="0 0 68 68">' +
        '<circle class="confirm-circle" cx="34" cy="34" r="30"/>' +
        '<path class="confirm-check" d="M21 35L30 44L47 26"/>' +
      '</svg>' +
      '<h3 style="text-align:center;margin:0;color:var(--navy);font-size:20px;font-weight:800;">' + t('s4_modal_title') + '</h3>' +
      '<div class="booking-summary-box">' +
        '<div><strong>' + t('s4_summary_student') + '</strong> ' + childLabel + ' | <strong>' + t('s4_summary_teacher') + '</strong> ' + teacherLabel + '</div>' +
        '<div><strong>' + t('s4_summary_datetime') + '</strong> ' + dateTimeLabel + '</div>' +
        '<div><strong>' + t('s4_summary_method') + '</strong> ' + methodLabel + '</div>' +
        '<div style="color:var(--teal);font-weight:700;"><strong>' + t('s4_summary_reminder_label') + '</strong> ' + t('s4_summary_reminder_text') + '</div>' +
      '</div>' +
      '<div class="sheet-actions">' +
        '<button type="button" class="btn-teal" data-action="sheet-back-today">' + t('s4_btn_back_today') + '</button>' +
        '<button type="button" class="btn-outline" data-action="cancel-booking">' + t('s4_btn_cancel') + '</button>' +
      '</div>'
    );
  }

  function updateScreen1ValidationUI(fromTyping) {
    var slotsWrap = document.getElementById('codeSlots');
    var err = document.getElementById('codeErrorMsg');
    var preview = document.getElementById('verifiedPreview');
    var submitBtn = document.getElementById('s1SubmitBtn');
    var valid = state.code === '482910';

    if (slotsWrap) {
      slotsWrap.querySelectorAll('.code-digit').forEach(function (inp) {
        inp.classList.toggle('is-valid', valid);
      });
      if (state.code.length === 6 && !valid) {
        slotsWrap.classList.add('is-error');
        if (fromTyping) {
          slotsWrap.classList.remove('is-shake');
          void slotsWrap.offsetWidth;
          slotsWrap.classList.add('is-shake');
        }
        if (err) err.classList.add('is-visible');
      } else {
        slotsWrap.classList.remove('is-error', 'is-shake');
        if (err) err.classList.remove('is-visible');
      }
    }
    if (preview) preview.classList.toggle('is-open', valid);
    if (submitBtn) submitBtn.disabled = !(valid && state.consent.data);
  }

  function bindCodeInputs() {
    var container = document.getElementById('screen-1');
    if (!container) return;

    container.addEventListener('input', function (e) {
      var target = e.target;
      if (!target.classList.contains('code-digit')) return;
      var val = target.value.replace(/\D/g, '').slice(0, 1);
      target.value = val;

      var inputs = Array.from(container.querySelectorAll('.code-digit'));
      var idx = parseInt(target.getAttribute('data-code-idx'), 10);
      if (val && idx < 5) {
        inputs[idx + 1].focus();
      }
      state.code = inputs.map(function (i) { return i.value; }).join('');
      updateScreen1ValidationUI(true);
    });

    container.addEventListener('keydown', function (e) {
      var target = e.target;
      if (!target.classList.contains('code-digit')) return;
      var inputs = Array.from(container.querySelectorAll('.code-digit'));
      var idx = parseInt(target.getAttribute('data-code-idx'), 10);
      if (e.key === 'Backspace' && !target.value && idx > 0) {
        inputs[idx - 1].focus();
        inputs[idx - 1].value = '';
        state.code = inputs.map(function (i) { return i.value; }).join('');
        updateScreen1ValidationUI(false);
      }
    });

    container.addEventListener('paste', function (e) {
      var target = e.target;
      if (!target.classList.contains('code-digit')) return;
      var text = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 6);
      if (!text) return;
      e.preventDefault();
      var inputs = Array.from(container.querySelectorAll('.code-digit'));
      text.split('').forEach(function (ch, i) {
        if (inputs[i]) inputs[i].value = ch;
      });
      state.code = inputs.map(function (i) { return i.value; }).join('');
      updateScreen1ValidationUI(true);
    });
  }

  function startQrScan() {
    var overlay = document.getElementById('qrOverlay');
    if (!overlay) return;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');

    clearTimeout(qrTimer);
    qrTimer = setTimeout(function () {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      var digits = '482910'.split('');
      var inputs = Array.from(document.querySelectorAll('#codeSlots .code-digit'));
      state.code = '';
      inputs.forEach(function (inp) { inp.value = ''; });
      digits.forEach(function (d, idx) {
        setTimeout(function () {
          if (inputs[idx]) inputs[idx].value = d;
          state.code += d;
          if (idx === 5) {
            updateScreen1ValidationUI(false);
          }
        }, idx * 75);
      });
    }, 1200);
  }

  document.addEventListener('click', function (e) {
    if (e.target.id === 'sheetBackdrop') {
      closeSheet();
      return;
    }
    var trigger = e.target.closest('[data-action]');
    if (!trigger) return;
    var action = trigger.getAttribute('data-action');

    switch (action) {
      case 'jump-screen':
      case 'nav': {
        var targetScr = parseInt(trigger.getAttribute('data-screen'), 10);
        if (targetScr > 1 && state.code !== '482910') {
          state.code = '482910';
          state.consent.data = true;
          state.consentTime = formatNowTime(state.lang);
        }
        closeSheet();
        goToScreen(targetScr);
        break;
      }

      case 'toggle-lang': {
        state.lang = state.lang === 'ar' ? 'en' : 'ar';
        renderAllScreens();
        if (state.screen === 4 && state.booking.confirmed) {
          openBookingConfirmedSheet();
        }
        break;
      }

      case 'reset-demo': {
        var currentLang = state.lang;
        state = createInitialState();
        state.lang = currentLang;
        closeSheet();
        renderAllScreens();
        goToScreen(1);
        break;
      }

      case 'open-qr': {
        startQrScan();
        break;
      }

      case 'close-qr': {
        clearTimeout(qrTimer);
        var ov = document.getElementById('qrOverlay');
        if (ov) {
          ov.classList.remove('is-open');
          ov.setAttribute('aria-hidden', 'true');
        }
        break;
      }

      case 'toggle-consent': {
        var key = trigger.getAttribute('data-key');
        state.consent[key] = !state.consent[key];
        trigger.classList.toggle('is-checked', state.consent[key]);
        trigger.setAttribute('aria-checked', String(state.consent[key]));
        if (key === 'data') {
          if (state.consent.data) {
            state.consentTime = formatNowTime(state.lang);
            var tsEl = document.getElementById('consentTs');
            if (tsEl) {
              tsEl.textContent = t('s1_consent_timestamp_prefix') + ' ' + state.consentTime;
              tsEl.classList.add('is-visible');
            }
          } else {
            var tsHide = document.getElementById('consentTs');
            if (tsHide) tsHide.classList.remove('is-visible');
          }
          updateScreen1ValidationUI(false);
        }
        break;
      }

      case 'open-privacy': {
        openSheet(
          '<h3 style="margin:0 0 8px;color:var(--navy);font-size:18px;font-weight:800;">' + t('s1_privacy_sheet_title') + '</h3>' +
          '<p style="margin:0 0 16px;color:var(--ink);font-size:15px;line-height:1.6;">' + t('s1_privacy_sheet_body') + '</p>' +
          '<button type="button" class="btn-primary" data-action="close-sheet">' + t('s1_privacy_sheet_close') + '</button>'
        );
        break;
      }

      case 'close-sheet': {
        closeSheet();
        break;
      }

      case 'submit-s1': {
        if (state.code === '482910' && state.consent.data) {
          showToast(t('s1_toast_linked'));
          setTimeout(function () {
            goToScreen(2);
          }, 900);
        }
        break;
      }

      case 'switch-child': {
        var nextChild = trigger.getAttribute('data-child');
        if (nextChild === state.child) return;
        state.child = nextChild;
        document.querySelectorAll('.sibling-pill').forEach(function (p) {
          p.classList.toggle('is-active', p.getAttribute('data-child') === nextChild);
        });
        var ahmedPanel = document.getElementById('childPanelAhmed');
        var saraPanel = document.getElementById('childPanelSara');
        var outgoing = nextChild === 'sara' ? ahmedPanel : saraPanel;
        var incoming = nextChild === 'sara' ? saraPanel : ahmedPanel;
        if (outgoing && incoming) {
          outgoing.classList.add('is-fading');
          setTimeout(function () {
            outgoing.classList.add('is-hidden');
            outgoing.classList.remove('is-fading');
            incoming.classList.remove('is-hidden');
            incoming.classList.add('is-fading');
            requestAnimationFrame(function () {
              incoming.classList.remove('is-fading');
            });
          }, 160);
        }
        break;
      }

      case 'toggle-pin': {
        state.pinVisible = !state.pinVisible;
        var pinVal = document.getElementById('pinValue');
        if (pinVal) pinVal.textContent = state.pinVisible ? '7391' : '••••';
        break;
      }

      case 'toggle-hw': {
        var hwKey = trigger.getAttribute('data-hw');
        if (hwKey !== 'math') return;
        state.hw.math = !state.hw.math;
        trigger.classList.toggle('is-done', state.hw.math);
        var badgeEl = document.getElementById('hwMathBadge');
        if (badgeEl) {
          badgeEl.className = 'hw-badge ' + (state.hw.math ? 'done' : 'due');
          badgeEl.textContent = state.hw.math ? t('s2_hw_done_badge') : t('s2_hw_due_badge');
        }
        var allDone = state.hw.arabic && state.hw.math;
        var progText = document.getElementById('hwProgressText');
        var progBar = document.getElementById('hwBarFill');
        var dot = document.getElementById('saraPendingDot');
        if (progText) {
          progText.textContent = allDone ? t('s2_hw_progress_2') : t('s2_hw_progress_1');
          progText.classList.toggle('is-complete', allDone);
        }
        if (progBar) progBar.classList.toggle('is-full', allDone);
        if (dot) dot.classList.toggle('is-hidden', allDone);
        break;
      }

      case 'toggle-child-view': {
        state.childView = !state.childView;
        trigger.classList.toggle('is-on', state.childView);
        trigger.setAttribute('aria-checked', String(state.childView));
        showToast(state.childView ? t('s2_toast_child_on') : t('s2_toast_child_off'));
        break;
      }

      case 'go-broadcast': {
        goToScreen(3);
        break;
      }

      case 'go-booking': {
        goToScreen(4);
        break;
      }

      case 'filter-bc': {
        state.filter = trigger.getAttribute('data-filter');
        renderScreen(3);
        break;
      }

      case 'confirm-read': {
        if (state.read) return;
        state.read = true;
        state.readTime = formatNowTime(state.lang);

        var card = document.getElementById('pinnedBroadcast');
        if (card) card.classList.add('is-read');

        var statusPill = document.getElementById('bcStatusPill');
        if (statusPill) {
          statusPill.classList.add('is-canceled');
          statusPill.innerHTML = '<i data-lucide="check-check"></i><span>' + t('s3_whatsapp_canceled') + '</span>';
        }

        var actionZone = document.getElementById('bcActionZone');
        if (actionZone) {
          actionZone.innerHTML =
            '<div class="read-registered-pill"><i data-lucide="check-check"></i><span>' + t('s3_read_registered') + ' – ' + state.readTime + '</span></div>' +
            '<button type="button" class="ask-teacher-link" data-action="go-booking">' + t('s3_ask_teacher_link') + '</button>';
        }

        var navBadge = document.getElementById('navBadge');
        if (navBadge) {
          navBadge.textContent = '0';
          navBadge.classList.add('is-zero');
        }
        if (window.lucide) window.lucide.createIcons();
        break;
      }

      case 'toggle-booking-child': {
        state.booking.child = state.booking.child === 'ahmed' ? 'sara' : 'ahmed';
        renderScreen(4);
        break;
      }

      case 'set-format': {
        state.booking.format = trigger.getAttribute('data-fmt');
        document.querySelectorAll('.format-pill').forEach(function (p) {
          p.classList.toggle('is-active', p.getAttribute('data-fmt') === state.booking.format);
        });
        var cBtnFmt = document.getElementById('s4ConfirmBtn');
        if (cBtnFmt && state.booking.slot) cBtnFmt.textContent = getS4CtaText();
        break;
      }

      case 'set-day': {
        state.booking.day = trigger.getAttribute('data-day');
        state.booking.slot = null;
        renderScreen(4);
        break;
      }

      case 'pick-slot': {
        var slot = trigger.getAttribute('data-slot');
        state.booking.slot = slot;
        document.querySelectorAll('.slot-btn:not(.is-booked)').forEach(function (b) {
          var isSel = b.getAttribute('data-slot') === slot;
          b.classList.toggle('is-selected', isSel);
          var lbl = formatSlotLabel(b.getAttribute('data-slot'), state.lang);
          b.innerHTML = (isSel ? '<i data-lucide="check" style="width:17px;height:17px;"></i>' : '') + '<span>' + lbl + '</span>';
        });
        var cBtn = document.getElementById('s4ConfirmBtn');
        if (cBtn) {
          cBtn.disabled = false;
          cBtn.textContent = getS4CtaText();
        }
        if (window.lucide) window.lucide.createIcons();
        break;
      }

      case 'pick-topic': {
        var tp = trigger.getAttribute('data-topic');
        state.booking.topic = state.booking.topic === tp ? null : tp;
        document.querySelectorAll('.topic-chip').forEach(function (c) {
          c.classList.toggle('is-active', c.getAttribute('data-topic') === state.booking.topic);
        });
        break;
      }

      case 'confirm-booking': {
        if (!state.booking.slot) return;
        state.booking.confirmed = true;
        var dayArr = state.booked[state.booking.day];
        if (dayArr && dayArr.indexOf(state.booking.slot) === -1) {
          dayArr.push(state.booking.slot);
        }
        renderScreen(4);
        openBookingConfirmedSheet();
        break;
      }

      case 'cancel-booking': {
        var bDay = state.booking.day;
        var bSlot = state.booking.slot;
        if (bSlot && state.booked[bDay]) {
          state.booked[bDay] = state.booked[bDay].filter(function (s) { return s !== bSlot; });
        }
        state.booking.confirmed = false;
        state.booking.slot = null;
        closeSheet();
        renderScreen(4);
        showToast(t('s4_toast_canceled'));
        break;
      }

      case 'sheet-back-today': {
        closeSheet();
        goToScreen(2);
        break;
      }
    }
  });

  // Init
  applyQueryParams();
  renderAllScreens();
  bindCodeInputs();
  goToScreen(state.screen);
  if (state.screen === 4 && state.booking.confirmed) {
    openBookingConfirmedSheet();
  }
})();
