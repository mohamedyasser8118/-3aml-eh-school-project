(function () {
  'use strict';

  var BRAND = { en: 'Rafeeq', ar: 'رفيق' };

  function createBaseState() {
    return {
      lang: 'ar',
      step: 1,
      mobileRole: 'parent',
      teacherTab: 'attendance',
      parentTab: 'today',
      kyc: {
        code: '',
        verified: false,
        pdplConsent: false,
        linked: false,
        consentTime: '8:00 ص'
      },
      attendance: {
        status: 'pending',
        time: '8:15 ص'
      },
      care: {
        meal: null,
        nap: null
      },
      grading: {
        framework: 'sbg',
        stars: 0,
        phonicsScore: null,
        dropLowest: true
      },
      bus: {
        stage: 'school'
      },
      latestPush: 'waiting',
      autoPlaying: false
    };
  }

  var state = createBaseState();
  var qrTimer = null;
  var autoPlayTimer = null;
  var pulseTimer = null;

  function t(key) {
    var dict = window.I18N && window.I18N[state.lang] ? window.I18N[state.lang] : {};
    return dict[key] !== undefined ? dict[key] : key;
  }

  function avatarHtml(file, initialAr, initialEn) {
    var ini = state.lang === 'en' ? initialEn : initialAr;
    return (
      '<img class="avatar-img" src="../assets/img/' + file + '" alt="' + ini + '" ' +
      'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-flex\';">' +
      '<span class="avatar-fallback" style="display:none">' + ini + '</span>'
    );
  }

  function applyStepPreset(stepNum) {
    var lang = state.lang;
    var mobileRole = state.mobileRole;
    state = createBaseState();
    state.lang = lang;
    state.mobileRole = mobileRole;
    state.step = stepNum;

    if (stepNum >= 2) {
      state.kyc = { code: '482910', verified: true, pdplConsent: true, linked: true, consentTime: lang === 'en' ? '8:00 AM' : '8:00 ص' };
      state.attendance = { status: 'present', time: lang === 'en' ? '8:15 AM' : '8:15 ص' };
      state.teacherTab = 'attendance';
      state.parentTab = 'today';
      state.latestPush = 'safe';
    }
    if (stepNum >= 3) {
      state.care = { meal: 'full', nap: '40m' };
      state.teacherTab = 'care';
      state.latestPush = 'care';
    }
    if (stepNum >= 4) {
      state.grading = { framework: 'sbg', stars: 4, phonicsScore: 3, dropLowest: true };
      state.teacherTab = 'grading';
    }
    if (stepNum >= 5) {
      state.bus = { stage: 'approaching' };
      state.teacherTab = 'bus';
      state.latestPush = 'bus_approaching';
    }
    if (stepNum >= 6) {
      state.parentTab = 'dashboard';
      state.teacherTab = 'bus';
    }
  }

  function applyQueryParams() {
    var params = new URLSearchParams(window.location.search);
    if (params.get('lang') === 'en') {
      state.lang = 'en';
    }
    if (params.get('stage') === '1') {
      document.documentElement.classList.add('is-stage');
      document.body.classList.add('is-stage');
    }
    if (params.get('embed') === '1') {
      document.documentElement.classList.add('is-embed');
      document.body.classList.add('is-embed');
      var role = params.get('role') === 'teacher' ? 'teacher' : 'parent';
      document.body.classList.add('role-' + role);
      state.mobileRole = role;
    }
    var st = parseInt(params.get('step'), 10);
    if (st >= 1 && st <= 6) {
      applyStepPreset(st);
    }
  }

  function triggerSyncPulse() {
    var el = document.getElementById('syncPulse');
    if (!el) return;
    el.classList.remove('is-pulsing');
    void el.offsetWidth;
    el.classList.add('is-pulsing');
    clearTimeout(pulseTimer);
    pulseTimer = setTimeout(function () {
      el.classList.remove('is-pulsing');
    }, 650);
  }

  function computeGradeMetrics() {
    var base = [3, 3, 1, 4];
    var curr = state.grading.phonicsScore !== null ? state.grading.phonicsScore : 3;
    var all = base.concat([curr]);
    var sum = all.reduce(function (a, b) { return a + b; }, 0);
    var raw = sum / all.length;
    var minVal = Math.min.apply(null, all);
    var dropAvg = (sum - minVal) / (all.length - 1);
    return {
      all: all,
      raw: raw.toFixed(2),
      dropped: dropAvg.toFixed(2),
      activeScore: state.grading.dropLowest ? dropAvg : raw,
      activeStr: (state.grading.dropLowest ? dropAvg : raw).toFixed(2)
    };
  }

  function statusBarHtml(timeStr) {
    return (
      '<div class="phone-status-bar" aria-hidden="true">' +
        '<span>' + timeStr + '</span>' +
        '<div class="notch-pill"></div>' +
        '<div class="status-icons"><i data-lucide="signal"></i><i data-lucide="wifi"></i><i data-lucide="battery"></i></div>' +
      '</div>'
    );
  }

  function renderTeacherPhone() {
    var tab = state.teacherTab;
    var isLinked = state.kyc.linked;
    var isPresent = state.attendance.status === 'present';
    var gm = computeGradeMetrics();
    var stepTime = ['8:00', '8:15', '12:45', '1:30', '2:55', '5:00'][Math.max(0, state.step - 1)];

    var bodyHtml = '';
    if (tab === 'attendance') {
      bodyHtml =
        '<div class="card">' +
          '<div class="card-head">' +
            '<span class="card-title"><i data-lucide="users"></i><span>' + t('t_class_title') + '</span></span>' +
            '<span class="effort-badge">' + t('t_effort_1tap') + '</span>' +
          '</div>' +
          '<div style="font-size:12px;color:var(--muted);font-weight:700;margin-bottom:8px;">' + t('t_class_sub') + '</div>' +

          '<div class="roster-row is-youssef">' +
            '<div class="roster-left">' +
              avatarHtml('youssef.jpg', 'ي', 'Y') +
              '<div>' +
                '<div class="roster-name">' + t('t_roster_youssef') + '</div>' +
                '<div class="roster-meta' + (isLinked ? ' is-linked' : '') + '">' + (isLinked ? t('t_status_linked_kyc') : t('t_status_waiting_kyc')) + '</div>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="present-btn' + (isPresent ? ' is-done' : '') + '" data-action="mark-present">' +
              (isPresent ? t('t_btn_present_done') : t('t_btn_present')) +
            '</button>' +
          '</div>' +

          ['1', '2', '3'].map(function (i) {
            return (
              '<div class="roster-row">' +
                '<div class="roster-left">' +
                  '<span class="avatar-fallback">' + t('t_classmate_' + i).charAt(0) + '</span>' +
                  '<div class="roster-name">' + t('t_classmate_' + i) + '</div>' +
                '</div>' +
                '<span class="mate-badge">' + t('t_classmate_present') + '</span>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
        '<div class="card" style="background:var(--teal-soft);border-color:#99F6E4;font-size:13px;font-weight:700;color:#0F766E;">' +
          t('t_att_hint') +
        '</div>';
    } else if (tab === 'care') {
      bodyHtml =
        '<div class="card">' +
          '<div class="card-head">' +
            '<span class="card-title"><i data-lucide="utensils"></i><span>' + t('t_care_header') + '</span></span>' +
            '<span class="effort-badge">' + t('t_effort_2taps') + '</span>' +
          '</div>' +

          '<div style="font-size:13px;font-weight:800;color:var(--navy);margin:6px 0;">' + t('t_meal_label') + '</div>' +
          '<div class="choice-grid">' +
            ['full', 'half', 'none'].map(function (m) {
              var active = state.care.meal === m;
              return '<button type="button" class="choice-btn' + (active ? ' is-selected' : '') + '" data-action="set-meal" data-val="' + m + '">' +
                '<span>' + t('t_meal_' + m) + '</span>' +
                (active ? '<i data-lucide="circle-check" style="width:18px;height:18px;color:var(--teal);"></i>' : '') +
              '</button>';
            }).join('') +
          '</div>' +

          '<div style="font-size:13px;font-weight:800;color:var(--navy);margin:6px 0;">' + t('t_nap_label') + '</div>' +
          '<div class="choice-grid" style="margin-bottom:0;">' +
            ['40', '20', 'none'].map(function (n) {
              var val = n === 'none' ? 'none' : n + 'm';
              var active = state.care.nap === val;
              return '<button type="button" class="choice-btn' + (active ? ' is-selected' : '') + '" data-action="set-nap" data-val="' + val + '">' +
                '<span>' + t('t_nap_' + n) + '</span>' +
                (active ? '<i data-lucide="circle-check" style="width:18px;height:18px;color:var(--teal);"></i>' : '') +
              '</button>';
            }).join('') +
          '</div>' +
        '</div>';
    } else if (tab === 'grading') {
      var isSbg = state.grading.framework === 'sbg';
      bodyHtml =
        '<div class="card">' +
          '<div class="card-head">' +
            '<span class="card-title"><i data-lucide="graduation-cap"></i><span>' + t('t_grade_header') + '</span></span>' +
          '</div>' +
          '<div class="fw-pills">' +
            '<button type="button" class="fw-pill' + (isSbg ? ' is-active' : '') + '" data-action="set-fw" data-fw="sbg">' + t('t_fw_sbg') + '</button>' +
            '<button type="button" class="fw-pill' + (!isSbg ? ' is-active' : '') + '" data-action="set-fw" data-fw="eyfs">' + t('t_fw_eyfs') + '</button>' +
          '</div>' +

          '<div class="drop-toggle-row">' +
            '<span>' + t('t_drop_lowest_label') + '</span>' +
            '<button type="button" class="toggle-switch' + (state.grading.dropLowest ? ' is-on' : '') + '" data-action="toggle-drop-lowest" role="switch" aria-checked="' + state.grading.dropLowest + '"></button>' +
          '</div>' +

          '<div style="font-size:13px;font-weight:800;color:var(--navy);">' + t('t_stars_label') + '</div>' +
          '<div class="stars-row">' +
            [1, 2, 3, 4, 5].map(function (st) {
              return '<button type="button" class="star-btn' + (state.grading.stars >= st ? ' is-lit' : '') + '" data-action="set-stars" data-val="' + st + '">★</button>';
            }).join('') +
            '<span style="font-size:13px;font-weight:800;color:var(--navy);margin-inline-start:6px;">' + (state.grading.stars || 0) + ' ' + t('t_stars_val') + '</span>' +
          '</div>' +

          '<div style="font-size:13px;font-weight:800;color:var(--navy);margin-bottom:6px;">' + t('t_phonics_label') + '</div>' +
          (isSbg
            ? '<div class="rubric-grid">' +
                [1, 2, 3, 4].map(function (sc) {
                  var sel = state.grading.phonicsScore === sc;
                  return '<button type="button" class="rubric-btn' + (sel ? ' is-selected' : '') + '" data-action="set-phonics" data-val="' + sc + '">' + t('t_sbg_' + sc) + '</button>';
                }).join('') +
              '</div>'
            : '<div class="rubric-grid">' +
                '<button type="button" class="rubric-btn' + (state.grading.phonicsScore === 2 ? ' is-selected' : '') + '" data-action="set-phonics" data-val="2">' + t('t_eyfs_emerging') + '</button>' +
                '<button type="button" class="rubric-btn' + (state.grading.phonicsScore === 3 || state.grading.phonicsScore === 4 ? ' is-selected' : '') + '" data-action="set-phonics" data-val="3">' + t('t_eyfs_expected') + '</button>' +
              '</div>'
          ) +

          '<div class="engine-box">' +
            '<div style="font-weight:800;color:var(--navy);">' + t('t_engine_title') + '</div>' +
            '<div style="font-size:12px;color:var(--muted);margin-top:2px;">' + t('t_engine_history') + '</div>' +
            '<div class="score-chips-row">' +
              gm.all.map(function (v, idx) {
                var isMin = state.grading.dropLowest && idx === 2;
                return '<span class="sc-chip' + (isMin ? ' is-dropped' : '') + '">' + v + '</span>';
              }).join('') +
            '</div>' +
            '<div class="engine-result ' + (state.grading.dropLowest ? 'is-good' : 'is-raw') + '">' +
              (state.grading.dropLowest ? t('t_engine_protected') : t('t_engine_raw')) +
            '</div>' +
          '</div>' +
        '</div>';
    } else {
      bodyHtml =
        '<div class="card">' +
          '<div class="card-head">' +
            '<span class="card-title"><i data-lucide="bus"></i><span>' + t('t_bus_header') + '</span></span>' +
          '</div>' +
          '<div style="font-size:12px;color:var(--muted);font-weight:700;margin-bottom:10px;">' + t('t_bus_sub') + '</div>' +

          '<button type="button" class="bus-milestone-btn' + (state.bus.stage === 'boarded' || state.bus.stage === 'approaching' || state.bus.stage === 'arrived' ? ' is-active' : '') + '" data-action="set-bus" data-stage="boarded">' +
            '<div><strong>' + t('t_bus_btn_boarded') + '</strong><span>' + t('t_bus_btn_boarded_sub') + '</span></div>' +
            '<i data-lucide="bus" style="color:var(--teal);"></i>' +
          '</button>' +

          '<button type="button" class="bus-milestone-btn' + (state.bus.stage === 'approaching' || state.bus.stage === 'arrived' ? ' is-active' : '') + '" data-action="set-bus" data-stage="approaching">' +
            '<div><strong>' + t('t_bus_btn_approaching') + '</strong><span>' + t('t_bus_btn_approaching_sub') + '</span></div>' +
            '<i data-lucide="clock" style="color:var(--amber-ink);"></i>' +
          '</button>' +

          '<button type="button" class="bus-milestone-btn' + (state.bus.stage === 'arrived' ? ' is-active' : '') + '" data-action="set-bus" data-stage="arrived">' +
            '<div><strong>' + t('t_bus_btn_arrived') + '</strong><span>' + t('t_bus_btn_arrived_sub') + '</span></div>' +
            '<i data-lucide="shield-check" style="color:var(--green-ink);"></i>' +
          '</button>' +
        '</div>' +

        '<div class="card" style="background:#EFF6FF;border-color:#BFDBFE;">' +
          '<div style="font-size:14px;font-weight:800;color:var(--navy);margin-bottom:4px;">' + t('t_end_day_title') + '</div>' +
          '<div style="font-size:13px;color:var(--ink);font-weight:600;">' + t('t_end_day_body') + '</div>' +
        '</div>';
    }

    return (
      statusBarHtml(stepTime) +
      '<div class="phone-topbar">' +
        '<div class="phone-topbar-user">' +
          avatarHtml('salma.jpg', 'س', 'S') +
          '<div>' +
            '<div class="topbar-title">' + (state.lang === 'en' ? 'Ms. Salma' : 'أ. سلمى') + '</div>' +
            '<div class="topbar-sub">' + t('t_class_title') + '</div>' +
          '</div>' +
        '</div>' +
        '<span class="topbar-pill">' + t('brand_name') + '</span>' +
      '</div>' +
      '<div class="phone-body">' + bodyHtml + '</div>' +
      '<nav class="phone-nav cols-4" aria-label="Teacher tabs">' +
        ['attendance', 'care', 'grading', 'bus'].map(function (tb) {
          var icon = tb === 'attendance' ? 'users' : (tb === 'care' ? 'utensils' : (tb === 'grading' ? 'graduation-cap' : 'bus'));
          return '<button type="button" class="pnav-btn' + (tab === tb ? ' is-active' : '') + '" data-action="set-teacher-tab" data-tab="' + tb + '">' +
            '<i data-lucide="' + icon + '"></i><span>' + t('t_tab_' + tb) + '</span>' +
          '</button>';
        }).join('') +
      '</nav>'
    );
  }

  function renderParentOnboardingHtml() {
    var codeValid = state.kyc.code === '482910';
    var canConfirm = codeValid && state.kyc.pdplConsent;
    var digits = (state.kyc.code + '      ').slice(0, 6).split('');

    return (
      '<div class="card" style="text-align:center;">' +
        '<div style="font-size:12px;font-weight:800;color:var(--teal);margin-bottom:4px;">' + t('p_step_label') + '</div>' +
        '<div style="font-size:18px;font-weight:800;color:var(--navy);margin-bottom:4px;">' + t('p_welcome_title') + '</div>' +
        '<div style="font-size:13px;color:var(--muted);font-weight:600;">' + t('p_welcome_sub') + '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div style="font-size:13px;font-weight:800;color:var(--navy);">' + t('p_code_label') + '</div>' +
        '<div class="code-slots" id="pCodeSlots" dir="ltr">' +
          digits.map(function (ch, idx) {
            return '<input type="text" inputmode="numeric" maxlength="1" class="code-digit' + (codeValid ? ' is-valid' : '') + '" data-code-idx="' + idx + '" value="' + ch.trim() + '" placeholder="' + '482910'[idx] + '">';
          }).join('') +
        '</div>' +
        '<div class="code-error" id="pCodeError">' + t('p_code_invalid') + '</div>' +
        '<button type="button" class="btn-outline" data-action="open-qr"><i data-lucide="camera"></i><span>' + t('p_scan_qr_btn') + '</span></button>' +
      '</div>' +

      (codeValid ? (
        '<div class="verified-card">' +
          '<div style="font-size:12px;font-weight:800;color:var(--green-ink);display:flex;align-items:center;gap:6px;margin-bottom:4px;">' +
            '<i data-lucide="circle-check" style="width:16px;height:16px;"></i><span>' + t('p_verified_badge') + '</span>' +
          '</div>' +
          '<div style="font-size:15px;font-weight:800;color:var(--navy);margin-bottom:6px;">' + t('p_school_name') + '</div>' +
          '<div style="display:inline-flex;align-items:center;gap:7px;background:#fff;padding:5px 10px;border-radius:999px;font-size:13px;font-weight:700;color:var(--navy);">' +
            avatarHtml('youssef.jpg', 'ي', 'Y') + '<span>' + t('p_youssef_chip') + '</span>' +
          '</div>' +
        '</div>'
      ) : '') +

      '<div class="card" style="background:#F1F5F9;">' +
        '<div style="font-size:13px;font-weight:800;color:var(--navy);margin-bottom:8px;display:flex;align-items:center;gap:6px;">' +
          '<i data-lucide="lock" style="width:15px;height:15px;color:var(--teal);"></i><span>' + t('p_pdpl_title') + '</span>' +
        '</div>' +
        '<div class="consent-row' + (state.kyc.pdplConsent ? ' is-checked' : '') + '" data-action="toggle-pdpl" role="checkbox" aria-checked="' + state.kyc.pdplConsent + '" tabindex="0">' +
          '<span class="consent-box"><i data-lucide="check"></i></span>' +
          '<span>' + t('p_pdpl_text') + '</span>' +
        '</div>' +
        (state.kyc.pdplConsent ? '<div style="font-size:11px;font-weight:800;color:var(--teal);margin-top:6px;margin-inline-start:30px;">' + t('p_pdpl_ts') + ' ✓</div>' : '') +
      '</div>' +

      '<button type="button" class="btn-primary" id="pConfirmBtn" data-action="confirm-kyc"' + (canConfirm ? '' : ' disabled') + '>' +
        t('p_confirm_enter') +
      '</button>'
    );
  }

  function renderParentTodayHtml() {
    var attOk = state.attendance.status === 'present';
    var busSt = state.bus.stage;
    var pushClass = 'push-banner';
    var pushText = t('p_push_waiting');
    if (busSt === 'arrived') {
      pushClass += ' is-safe';
      pushText = t('p_push_bus_arrived');
    } else if (busSt === 'approaching') {
      pushClass += ' is-bus';
      pushText = t('p_push_bus_approaching');
    } else if (busSt === 'boarded') {
      pushClass += ' is-bus';
      pushText = t('p_push_bus_boarded');
    } else if (state.care.meal && state.care.nap && state.latestPush === 'care') {
      pushClass += ' is-safe';
      pushText = t('p_push_care');
    } else if (attOk) {
      pushClass += ' is-safe';
      pushText = t('p_push_safe');
    }

    var mealKey = state.care.meal ? 'p_chip_meal_' + state.care.meal : 'p_chip_meal_pending';
    var napKey = state.care.nap ? 'p_chip_nap_' + state.care.nap.replace('m', '') : 'p_chip_nap_pending';

    var step1Class = attOk ? 'is-done' : '';
    var step2Class = (busSt === 'boarded' || busSt === 'approaching' || busSt === 'arrived') ? 'is-done' : '';
    var step3Class = busSt === 'arrived' ? 'is-done' : (busSt === 'approaching' ? 'is-current' : '');

    var gm = computeGradeMetrics();
    var hasGrades = state.grading.stars > 0 || state.grading.phonicsScore !== null;

    return (
      '<div class="' + pushClass + '">' +
        '<div class="push-head"><i data-lucide="bell" style="width:13px;height:13px;"></i><span>' + t('p_push_title') + '</span></div>' +
        '<div class="push-text">' + pushText + '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head"><span class="card-title"><i data-lucide="utensils"></i><span>' + t('p_today_care_title') + '</span></span></div>' +
        '<div class="care-chips">' +
          '<span class="care-chip' + (state.care.meal ? ' is-lit' : '') + '">' + t(mealKey) + '</span>' +
          '<span class="care-chip' + (state.care.nap ? ' is-lit' : '') + '">' + t(napKey) + '</span>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head"><span class="card-title"><i data-lucide="bus"></i><span>' + t('p_transit_title') + '</span></span></div>' +
        '<div class="transit-bar">' +
          '<div class="transit-step ' + step1Class + '">✓ ' + t('p_transit_1') + '</div>' +
          '<div class="transit-step ' + step2Class + '">' + (step2Class ? '✓ ' : '') + t('p_transit_2') + '</div>' +
          '<div class="transit-step ' + step3Class + '">' + (busSt === 'arrived' ? t('p_transit_3_done') : t('p_transit_3')) + '</div>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head"><span class="card-title"><i data-lucide="sparkles"></i><span>' + t('p_quick_grade_title') + '</span></span></div>' +
        (hasGrades
          ? '<div style="font-size:14px;font-weight:800;color:var(--green-ink);margin-bottom:6px;">' +
              '★ ' + (state.grading.stars || 4) + '/5 · ' + (state.grading.dropLowest ? t('p_card_acad_proficient') : t('p_card_acad_approaching')) +
            '</div>'
          : '<div style="font-size:13px;color:var(--muted);font-weight:600;margin-bottom:8px;">' + t('p_grade_pending') + '</div>'
        ) +
        '<button type="button" class="btn-teal" data-action="set-parent-tab" data-tab="dashboard">' + t('p_open_dash_btn') + '</button>' +
      '</div>'
    );
  }

  function renderParentDashboardHtml() {
    var gm = computeGradeMetrics();
    var careDone = state.care.meal === 'full' && state.care.nap === '40m';
    var isEyfs = state.grading.framework === 'eyfs';
    var acadLabel = isEyfs ? t('p_card_acad_eyfs') : (state.grading.dropLowest ? t('p_card_acad_proficient') : t('p_card_acad_approaching'));
    var acadWidth = isEyfs ? '85%' : (state.grading.dropLowest ? '81.25%' : '70%');
    var acadColor = state.grading.dropLowest || isEyfs ? '#16A34A' : '#F59E0B';
    var starsNow = state.grading.stars || 4;

    return (
      '<div style="margin-bottom:10px;">' +
        '<div style="font-size:17px;font-weight:800;color:var(--navy);">' + t('p_dash_header') + '</div>' +
        '<div style="font-size:12px;color:var(--muted);font-weight:700;">' + t('p_dash_sub') + '</div>' +
      '</div>' +

      '<div class="dash-grid">' +
        // Card 1: Attendance Rate
        '<div class="card" style="margin-bottom:0;border-inline-start:5px solid #16A34A;">' +
          '<div class="dash-stat-row">' +
            '<div>' +
              '<div class="card-title"><i data-lucide="shield-check"></i><span>' + t('p_card_att_title') + '</span></div>' +
              '<div style="font-size:12px;color:var(--green-ink);font-weight:700;margin-top:3px;">' + t('p_card_att_sub') + '</div>' +
            '</div>' +
            '<div class="dash-big-num">' + t('p_card_att_val') + '</div>' +
          '</div>' +
        '</div>' +

        // Card 2: Daily Care Summary
        '<div class="card" style="margin-bottom:0;border-inline-start:5px solid var(--teal);">' +
          '<div class="card-title" style="margin-bottom:4px;"><i data-lucide="utensils"></i><span>' + t('p_card_care_title') + '</span></div>' +
          '<div style="font-size:13px;font-weight:700;color:var(--ink);">' + (careDone ? t('p_card_care_sub_ok') : t('p_card_care_sub_wait')) + '</div>' +
        '</div>' +

        // Card 3: Behavioral Trend
        '<div class="card" style="margin-bottom:0;border-inline-start:5px solid #16A34A;">' +
          '<div class="card-head" style="margin-bottom:2px;">' +
            '<span class="card-title"><i data-lucide="smile"></i><span>' + t('p_card_beh_title') + '</span></span>' +
            '<span style="font-size:12px;font-weight:800;color:#D97706;">' + t('p_card_beh_today') + ' ' + starsNow + '/5 ★</span>' +
          '</div>' +
          '<div class="smiley-strip">' +
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function () {
              return '<span class="smiley-dot"><i data-lucide="smile"></i></span>';
            }).join('') +
          '</div>' +
          '<div style="font-size:12px;font-weight:800;color:var(--navy);">' + t('p_card_beh_avg') + '</div>' +
        '</div>' +

        // Card 4: Academic Progress
        '<div class="card" style="margin-bottom:0;border-inline-start:5px solid var(--navy);">' +
          '<div class="card-title" style="margin-bottom:4px;"><i data-lucide="book-open"></i><span>' + t('p_card_acad_title') + '</span></div>' +
          '<div style="font-size:14px;font-weight:800;color:' + acadColor + ';">' + acadLabel + '</div>' +
          '<div class="prog-track"><div class="prog-fill" style="width:' + acadWidth + ';background:' + acadColor + ';"></div></div>' +
          '<div style="font-size:12px;font-weight:700;color:var(--teal);">' + (state.grading.dropLowest ? t('p_card_acad_badge_on') : t('p_card_acad_badge_off')) + '</div>' +
        '</div>' +

        '<div class="guardrail-pill">' + t('p_guardrail_pill') + '</div>' +
      '</div>'
    );
  }

  function renderParentPhone() {
    var stepTime = ['8:00', '8:15', '12:45', '1:30', '2:55', '5:00'][Math.max(0, state.step - 1)];
    var inner = !state.kyc.linked
      ? renderParentOnboardingHtml()
      : (state.parentTab === 'dashboard' ? renderParentDashboardHtml() : renderParentTodayHtml());

    return (
      statusBarHtml(stepTime) +
      '<div class="phone-topbar">' +
        '<div class="phone-topbar-user">' +
          avatarHtml('nour.jpg', 'ن', 'N') +
          '<div>' +
            '<div class="topbar-title">' + t('p_greeting') + '</div>' +
            '<div class="topbar-sub">' + t('p_child_badge') + '</div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="topbar-pill" data-action="open-pdpl-sheet">' + t('p_kyc_pill') + '</button>' +
      '</div>' +
      '<div class="phone-body">' + inner + '</div>' +
      (state.kyc.linked ? (
        '<nav class="phone-nav cols-2" aria-label="Parent tabs">' +
          '<button type="button" class="pnav-btn' + (state.parentTab === 'today' ? ' is-active' : '') + '" data-action="set-parent-tab" data-tab="today">' +
            '<i data-lucide="house"></i><span>' + t('p_nav_today') + '</span>' +
          '</button>' +
          '<button type="button" class="pnav-btn' + (state.parentTab === 'dashboard' ? ' is-active' : '') + '" data-action="set-parent-tab" data-tab="dashboard">' +
            '<i data-lucide="list-checks"></i><span>' + t('p_nav_dashboard') + '</span>' +
          '</button>' +
        '</nav>'
      ) : '') +
      '<div class="toast-host" id="pToastHost"></div>' +
      '<div class="sheet-backdrop" id="pSheetBackdrop" data-action="close-sheet"><div class="bottom-sheet" id="pBottomSheet"></div></div>' +
      '<div class="qr-overlay" id="pQrOverlay">' +
        '<div style="width:100%;display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="font-weight:800;">' + t('brand_name') + '</span>' +
          '<button type="button" class="topbar-pill" style="background:transparent;color:#fff;border-color:rgba(255,255,255,0.4);" data-action="close-qr">' + t('p_qr_cancel') + '</button>' +
        '</div>' +
        '<div class="qr-viewfinder"><div class="qr-corner tl"></div><div class="qr-corner tr"></div><div class="qr-corner bl"></div><div class="qr-corner br"></div><div class="qr-scan-line"></div><i data-lucide="qr-code" style="width:96px;height:96px;color:rgba(255,255,255,0.25);"></i></div>' +
        '<p style="text-align:center;font-size:14px;font-weight:700;margin:0;">' + t('p_qr_scanning') + '</p>' +
      '</div>'
    );
  }

  function scaleDualStage() {
    var stage = document.getElementById('dualStage');
    var header = document.getElementById('studioHeader');
    if (!stage) return;
    if (document.body.classList.contains('is-embed') || window.innerWidth <= 900) {
      stage.style.transform = '';
      stage.style.marginBottom = '';
      return;
    }
    var headerH = header ? header.offsetHeight : 100;
    var availH = window.innerHeight - headerH - 42;
    var availW = window.innerWidth - 40;
    var natW = 940;
    var natH = 840;
    var scale = Math.min(availW / natW, availH / natH, 1);
    stage.style.transform = scale < 1 ? 'scale(' + scale + ')' : '';
    stage.style.marginBottom = scale < 1 ? (-natH * (1 - scale)) + 'px' : '';
  }

  function renderAll() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('mobile-role-parent', state.mobileRole === 'parent');
    document.body.classList.toggle('mobile-role-teacher', state.mobileRole === 'teacher');

    document.querySelectorAll('[data-brand]').forEach(function (el) {
      el.textContent = BRAND[state.lang];
    });
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    var autoBtn = document.getElementById('autoPlayBtn');
    if (autoBtn) {
      autoBtn.innerHTML = '<i data-lucide="' + (state.autoPlaying ? 'x' : 'play') + '"></i><span>' +
        (state.autoPlaying ? t('autoplay_stop') : t('autoplay_btn')) + '</span>';
    }

    document.querySelectorAll('.timeline-step').forEach(function (b) {
      b.classList.toggle('is-active', parseInt(b.getAttribute('data-step'), 10) === state.step);
    });

    document.querySelectorAll('.mobile-role-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-role') === state.mobileRole);
    });

    var tRoot = document.getElementById('teacherScreenRoot');
    var pRoot = document.getElementById('parentScreenRoot');
    if (tRoot) tRoot.innerHTML = renderTeacherPhone();
    if (pRoot) pRoot.innerHTML = renderParentPhone();

    bindCodeInputs();
    if (window.lucide) window.lucide.createIcons();
    scaleDualStage();
  }

  function showToast(msg) {
    var host = document.getElementById('pToastHost');
    if (!host) return;
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(function () { el.remove(); }, 2200);
  }

  function bindCodeInputs() {
    var slots = document.getElementById('pCodeSlots');
    if (!slots) return;
    var inputs = Array.from(slots.querySelectorAll('.code-digit'));
    inputs.forEach(function (inp) {
      inp.addEventListener('input', function () {
        var val = inp.value.replace(/\D/g, '').slice(0, 1);
        inp.value = val;
        var idx = parseInt(inp.getAttribute('data-code-idx'), 10);
        if (val && idx < 5) inputs[idx + 1].focus();
        state.kyc.code = inputs.map(function (i) { return i.value; }).join('');
        if (state.kyc.code === '482910') {
          state.kyc.verified = true;
          renderAll();
        } else if (state.kyc.code.length === 6) {
          slots.classList.add('is-error', 'is-shake');
          var err = document.getElementById('pCodeError');
          if (err) err.classList.add('is-visible');
        } else {
          slots.classList.remove('is-error', 'is-shake');
        }
      });
      inp.addEventListener('keydown', function (e) {
        var idx = parseInt(inp.getAttribute('data-code-idx'), 10);
        if (e.key === 'Backspace' && !inp.value && idx > 0) {
          inputs[idx - 1].focus();
          inputs[idx - 1].value = '';
          state.kyc.code = inputs.map(function (i) { return i.value; }).join('');
        }
      });
    });
  }

  function startQrScan() {
    var ov = document.getElementById('pQrOverlay');
    if (!ov) return;
    ov.classList.add('is-open');
    clearTimeout(qrTimer);
    qrTimer = setTimeout(function () {
      ov.classList.remove('is-open');
      state.kyc.code = '482910';
      state.kyc.verified = true;
      renderAll();
    }, 1100);
  }

  function stopAutoPlay() {
    state.autoPlaying = false;
    clearInterval(autoPlayTimer);
    autoPlayTimer = null;
  }

  function toggleAutoPlay() {
    if (state.autoPlaying) {
      stopAutoPlay();
      renderAll();
      return;
    }
    state.autoPlaying = true;
    applyStepPreset(1);
    state.autoPlaying = true;
    renderAll();
    autoPlayTimer = setInterval(function () {
      if (state.step >= 6) {
        stopAutoPlay();
        renderAll();
        return;
      }
      applyStepPreset(state.step + 1);
      state.autoPlaying = true;
      triggerSyncPulse();
      renderAll();
    }, 2200);
  }

  document.addEventListener('click', function (e) {
    if (e.target.id === 'pSheetBackdrop') {
      e.target.classList.remove('is-open');
      return;
    }
    var trg = e.target.closest('[data-action]');
    if (!trg) return;
    var act = trg.getAttribute('data-action');

    switch (act) {
      case 'jump-step':
        stopAutoPlay();
        applyStepPreset(parseInt(trg.getAttribute('data-step'), 10));
        triggerSyncPulse();
        renderAll();
        break;
      case 'toggle-autoplay':
        toggleAutoPlay();
        break;
      case 'toggle-lang':
        state.lang = state.lang === 'ar' ? 'en' : 'ar';
        renderAll();
        break;
      case 'reset-day':
        stopAutoPlay();
        applyStepPreset(1);
        renderAll();
        break;
      case 'switch-mobile-role':
        state.mobileRole = trg.getAttribute('data-role');
        renderAll();
        break;
      case 'set-teacher-tab':
        state.teacherTab = trg.getAttribute('data-tab');
        renderAll();
        break;
      case 'set-parent-tab':
        state.parentTab = trg.getAttribute('data-tab');
        renderAll();
        break;
      case 'open-qr':
        startQrScan();
        break;
      case 'close-qr':
        clearTimeout(qrTimer);
        var ov = document.getElementById('pQrOverlay');
        if (ov) ov.classList.remove('is-open');
        break;
      case 'toggle-pdpl':
        state.kyc.pdplConsent = !state.kyc.pdplConsent;
        renderAll();
        break;
      case 'confirm-kyc':
        if (state.kyc.code === '482910' && state.kyc.pdplConsent) {
          state.kyc.linked = true;
          state.step = Math.max(state.step, 1);
          triggerSyncPulse();
          renderAll();
          showToast(t('p_toast_linked'));
        }
        break;
      case 'mark-present':
        if (!state.kyc.linked) state.kyc.linked = true;
        state.attendance.status = 'present';
        state.step = Math.max(state.step, 2);
        state.latestPush = 'safe';
        triggerSyncPulse();
        renderAll();
        break;
      case 'set-meal':
        if (!state.kyc.linked) state.kyc.linked = true;
        state.care.meal = trg.getAttribute('data-val');
        state.step = Math.max(state.step, 3);
        if (state.care.nap) state.latestPush = 'care';
        triggerSyncPulse();
        renderAll();
        break;
      case 'set-nap':
        if (!state.kyc.linked) state.kyc.linked = true;
        state.care.nap = trg.getAttribute('data-val');
        state.step = Math.max(state.step, 3);
        if (state.care.meal) state.latestPush = 'care';
        triggerSyncPulse();
        renderAll();
        break;
      case 'set-fw':
        state.grading.framework = trg.getAttribute('data-fw');
        renderAll();
        break;
      case 'toggle-drop-lowest':
        state.grading.dropLowest = !state.grading.dropLowest;
        triggerSyncPulse();
        renderAll();
        break;
      case 'set-stars':
        if (!state.kyc.linked) state.kyc.linked = true;
        state.grading.stars = parseInt(trg.getAttribute('data-val'), 10);
        state.step = Math.max(state.step, 4);
        triggerSyncPulse();
        renderAll();
        break;
      case 'set-phonics':
        if (!state.kyc.linked) state.kyc.linked = true;
        state.grading.phonicsScore = parseInt(trg.getAttribute('data-val'), 10);
        state.step = Math.max(state.step, 4);
        triggerSyncPulse();
        renderAll();
        break;
      case 'set-bus':
        if (!state.kyc.linked) state.kyc.linked = true;
        state.attendance.status = 'present';
        state.bus.stage = trg.getAttribute('data-stage');
        state.step = Math.max(state.step, 5);
        state.latestPush = 'bus_' + state.bus.stage;
        triggerSyncPulse();
        renderAll();
        break;
      case 'open-pdpl-sheet': {
        var bd = document.getElementById('pSheetBackdrop');
        var sh = document.getElementById('pBottomSheet');
        if (bd && sh) {
          sh.innerHTML =
            '<h3 style="margin:0 0 8px;font-size:17px;color:var(--navy);">' + t('p_pdpl_sheet_title') + '</h3>' +
            '<p style="margin:0 0 14px;font-size:14px;color:var(--ink);">' + t('p_pdpl_sheet_body') + '</p>' +
            '<button type="button" class="btn-primary" data-action="close-sheet">' + t('p_close') + '</button>';
          bd.classList.add('is-open');
        }
        break;
      }
      case 'close-sheet': {
        var bdc = document.getElementById('pSheetBackdrop');
        if (bdc) bdc.classList.remove('is-open');
        break;
      }
    }
  });

  window.addEventListener('message', function (ev) {
    if (ev.data && ev.data.type === 'set-step' && ev.data.step) {
      stopAutoPlay();
      applyStepPreset(parseInt(ev.data.step, 10));
      triggerSyncPulse();
      renderAll();
    }
  });

  window.addEventListener('resize', scaleDualStage);

  applyQueryParams();
  renderAll();
})();
