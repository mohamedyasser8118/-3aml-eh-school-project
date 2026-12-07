(function () {
  'use strict';

  var BRAND = { en: '3aml eh', ar: 'عامل ايه' };

  function makeInitialStudents() {
    return [
      {
        id: 'youssef',
        ar: 'يوسف أحمد',
        en: 'Youssef Ahmed',
        ageAr: '4 سنوات',
        ageEn: 'Age 4',
        avatar: 'youssef.jpg',
        linked: false,
        attendance: 'pending',
        attTime: '8:15',
        meal: null,
        nap: null,
        tags: [],
        note: '',
        stars: 0,
        phonicsScore: null,
        priorScores: [3, 3, 1, 4],
        bus: 'school'
      },
      {
        id: 'laila',
        ar: 'ليلى كريم',
        en: 'Laila Karim',
        ageAr: '4 سنوات',
        ageEn: 'Age 4',
        avatar: null,
        linked: true,
        attendance: 'present',
        attTime: '8:05',
        meal: 'full',
        nap: '40m',
        tags: ['water', 'happy'],
        note: '',
        stars: 5,
        phonicsScore: 4,
        priorScores: [4, 3, 4, 4],
        bus: 'school'
      },
      {
        id: 'omar',
        ar: 'عمر طارق',
        en: 'Omar Tarek',
        ageAr: '4 سنوات',
        ageEn: 'Age 4',
        avatar: null,
        linked: true,
        attendance: 'present',
        attTime: '8:08',
        meal: 'half',
        nap: '20m',
        tags: ['shared'],
        note: '',
        stars: 4,
        phonicsScore: 3,
        priorScores: [3, 3, 3, 3],
        bus: 'school'
      },
      {
        id: 'mariam',
        ar: 'مريم حسن',
        en: 'Mariam Hassan',
        ageAr: '4 سنوات',
        ageEn: 'Age 4',
        avatar: null,
        linked: true,
        attendance: 'present',
        attTime: '8:10',
        meal: 'full',
        nap: '40m',
        tags: ['water'],
        note: '',
        stars: 5,
        phonicsScore: 4,
        priorScores: [4, 4, 3, 4],
        bus: 'school'
      }
    ];
  }

  function createBaseState() {
    return {
      lang: 'ar',
      viewMode: 'dual',
      mobileRole: 'parent',
      step: 1,
      teacherTab: 'attendance',
      parentTab: 'today',
      activeStudentId: 'youssef',
      kyc: {
        code: '',
        verified: false,
        pdplConsent: false,
        linked: false
      },
      gradingConfig: {
        framework: 'sbg',
        dropLowest: true
      },
      students: makeInitialStudents(),
      latestPush: 'waiting',
      workdayEnded: false,
      dayLog: [],
      unreadLogCount: 0,
      autoPlaying: false,
      shortDemo: false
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

  function getStudent(id) {
    var targetId = id || state.activeStudentId;
    for (var i = 0; i < state.students.length; i++) {
      if (state.students[i].id === targetId) return state.students[i];
    }
    return state.students[0];
  }

  function getYoussef() {
    return getStudent('youssef');
  }

  function formatTimeStamp(t24, isAm) {
    if (state.lang === 'en') return t24 + (isAm ? ' AM' : ' PM');
    return t24 + (isAm ? ' ص' : ' م');
  }

  function pushDayLog(id, timeAr, timeEn, textKey) {
    for (var i = 0; i < state.dayLog.length; i++) {
      if (state.dayLog[i].id === id) return;
    }
    state.dayLog.unshift({
      id: id,
      timeAr: timeAr,
      timeEn: timeEn,
      textKey: textKey
    });
    if (state.parentTab !== 'log') {
      state.unreadLogCount += 1;
    }
  }

  function avatarHtml(file, initialAr, initialEn) {
    var ini = state.lang === 'en' ? initialEn : initialAr;
    if (!file) {
      return '<span class="avatar-fallback">' + ini + '</span>';
    }
    return (
      '<img class="avatar-img" src="../assets/img/' + file + '" alt="' + ini + '" ' +
      'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-flex\';">' +
      '<span class="avatar-fallback" style="display:none">' + ini + '</span>'
    );
  }

  function applyStepPreset(stepNum) {
    var lang = state.lang;
    var viewMode = state.viewMode;
    var mobileRole = state.mobileRole;
    var shortDemo = state.shortDemo;
    state = createBaseState();
    state.lang = lang;
    state.viewMode = viewMode;
    state.mobileRole = mobileRole;
    state.shortDemo = shortDemo;
    state.step = stepNum;

    var y = getYoussef();

    if (stepNum >= 2) {
      state.kyc = { code: '482910', verified: true, pdplConsent: true, linked: true };
      y.linked = true;
      y.attendance = 'present';
      state.teacherTab = 'attendance';
      state.parentTab = 'today';
      state.latestPush = 'safe';
      pushDayLog('kyc', '8:00 ص', '8:00 AM', 'p_log_kyc');
      pushDayLog('present', '8:15 ص', '8:15 AM', 'p_log_present');
    }
    if (stepNum >= 3) {
      y.meal = 'full';
      y.nap = '40m';
      y.tags = ['water', 'happy'];
      state.teacherTab = 'care';
      state.latestPush = 'care';
      pushDayLog('care', '12:45 م', '12:45 PM', 'p_log_care');
    }
    if (stepNum >= 4) {
      y.stars = 4;
      y.phonicsScore = 3;
      state.teacherTab = 'grading';
      state.latestPush = 'grade';
      pushDayLog('grade', '1:30 م', '1:30 PM', 'p_log_grade');
    }
    if (stepNum >= 5) {
      y.bus = 'approaching';
      state.teacherTab = 'bus';
      state.latestPush = 'bus_approaching';
      pushDayLog('bus_boarded', '2:30 م', '2:30 PM', 'p_log_bus_boarded');
      pushDayLog('bus_approaching', '2:55 م', '2:55 PM', 'p_log_bus_approaching');
    }
    if (stepNum >= 6) {
      state.workdayEnded = true;
      state.parentTab = 'dashboard';
      state.teacherTab = 'bus';
      pushDayLog('end_day', '5:00 م', '5:00 PM', 'p_log_end_day');
    }
    state.unreadLogCount = 0;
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
    var mode = params.get('mode');
    if (mode === 'teacher' || mode === 'parent' || mode === 'dual') {
      state.viewMode = mode;
    }
    if (params.get('demo') === 'short') {
      state.shortDemo = true;
    }
    var st = parseInt(params.get('step'), 10);
    if (st >= 1 && st <= 6) {
      applyStepPreset(st);
    }
  }

  function isStepDone(n) {
    var y = getYoussef();
    if (n === 1) return state.kyc.linked;
    if (n === 2) return y.attendance === 'present';
    if (n === 3) return !!(y.meal && y.nap);
    if (n === 4) return y.stars > 0 && y.phonicsScore !== null;
    if (n === 5) return y.bus === 'boarded' || y.bus === 'approaching' || y.bus === 'arrived';
    if (n === 6) return state.workdayEnded || state.parentTab === 'dashboard';
    return false;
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

  function computeGradeMetrics(student) {
    var s = student || getYoussef();
    var base = s.priorScores.slice();
    var curr = s.phonicsScore !== null ? s.phonicsScore : 3;
    var all = base.concat([curr]);
    var sum = all.reduce(function (a, b) { return a + b; }, 0);
    var raw = sum / all.length;

    var minIdx = 0;
    for (var i = 1; i < all.length; i++) {
      if (all[i] < all[minIdx]) minIdx = i;
    }
    var dropAvg = (sum - all[minIdx]) / (all.length - 1);
    var activeVal = state.gradingConfig.dropLowest ? dropAvg : raw;

    var starsToday = s.stars || 4;
    var coopAvg = ((4.25 * 4 + starsToday) / 5).toFixed(1);

    var levelKey = activeVal >= 3.0 ? 't_level_proficient' : (activeVal >= 2.0 ? 't_level_approaching' : 't_level_beginning');
    var pct = Math.max(15, Math.min(100, (activeVal / 4) * 100));

    return {
      all: all,
      minIdx: minIdx,
      rawVal: raw,
      rawStr: raw.toFixed(2),
      dropVal: dropAvg,
      dropStr: dropAvg.toFixed(2),
      activeVal: activeVal,
      activeStr: activeVal.toFixed(2),
      levelKey: levelKey,
      pct: pct.toFixed(1),
      coopAvg: coopAvg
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

  function studentPillsHtml() {
    return (
      '<div class="student-pills">' +
        state.students.map(function (st) {
          var active = st.id === state.activeStudentId;
          var label = state.lang === 'en' ? st.en.split(' ')[0] : st.ar.split(' ')[0];
          return '<button type="button" class="student-pill' + (active ? ' is-active' : '') + '" data-action="select-student" data-id="' + st.id + '">' + label + '</button>';
        }).join('') +
      '</div>'
    );
  }

  function renderTeacherPhone() {
    var tab = state.teacherTab;
    var y = getYoussef();
    var activeStudent = getStudent();
    var presentCount = state.students.filter(function (s) { return s.attendance === 'present'; }).length;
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

          state.students.map(function (st) {
            var isY = st.id === 'youssef';
            var stName = state.lang === 'en' ? st.en : st.ar;
            var stAge = state.lang === 'en' ? st.ageEn : st.ageAr;
            var linkTxt = isY ? (st.linked ? t('t_status_linked_kyc') : t('t_status_waiting_kyc')) : t('t_status_linked_auto');
            var btnClass = 'present-btn';
            var btnLabel = t('t_att_pending');
            if (st.attendance === 'present') {
              btnClass += ' is-done';
              btnLabel = (state.lang === 'en' ? 'Present – ' : 'حاضر – ') + st.attTime + ' ✓';
            } else if (st.attendance === 'late') {
              btnClass += ' is-late';
              btnLabel = t('t_att_late');
            } else if (st.attendance === 'absent') {
              btnClass += ' is-absent';
              btnLabel = t('t_att_absent');
            }

            return (
              '<div class="roster-row' + (isY ? ' is-youssef' : '') + '">' +
                '<div class="roster-left">' +
                  avatarHtml(st.avatar, st.ar.charAt(0), st.en.charAt(0)) +
                  '<div>' +
                    '<div class="roster-name">' + stName + ' <span style="font-size:11px;color:var(--muted);">(' + stAge + ')</span></div>' +
                    '<div class="roster-meta' + (st.linked ? ' is-linked' : '') + '">' + linkTxt + '</div>' +
                  '</div>' +
                '</div>' +
                '<button type="button" class="' + btnClass + '" data-action="toggle-student-att" data-id="' + st.id + '">' + btnLabel + '</button>' +
              '</div>'
            );
          }).join('') +

          '<button type="button" class="btn-outline" data-action="mark-all-present" style="margin-top:4px;">' + t('t_mark_all_present') + '</button>' +
        '</div>' +
        '<div class="card" style="background:var(--teal-soft);border-color:#99F6E4;font-size:12.5px;font-weight:700;color:#0F766E;">' +
          t('t_att_hint') +
        '</div>' +
        (y.attendance === 'present' ? '<button type="button" class="btn-teal" data-action="set-teacher-tab" data-tab="care">' + t('t_next_to_care') + '</button>' : '');
    } else if (tab === 'care') {
      var cName = state.lang === 'en' ? activeStudent.en.split(' ')[0] : activeStudent.ar.split(' ')[0];
      bodyHtml =
        studentPillsHtml() +
        '<div class="card">' +
          '<div class="card-head">' +
            '<span class="card-title"><i data-lucide="utensils"></i><span>' + t('t_care_header') + ' — ' + cName + '</span></span>' +
            '<span class="effort-badge">' + t('t_effort_2taps') + '</span>' +
          '</div>' +

          '<div style="font-size:13px;font-weight:800;color:var(--navy);margin:4px 0;">' + t('t_meal_label') + '</div>' +
          '<div class="choice-grid">' +
            ['full', 'half', 'none'].map(function (m) {
              var active = activeStudent.meal === m;
              return '<button type="button" class="choice-btn' + (active ? ' is-selected' : '') + '" data-action="set-meal" data-val="' + m + '">' +
                '<span>' + t('t_meal_' + m) + '</span>' +
                (active ? '<i data-lucide="circle-check" style="width:17px;height:17px;color:var(--teal);"></i>' : '') +
              '</button>';
            }).join('') +
          '</div>' +

          '<div style="font-size:13px;font-weight:800;color:var(--navy);margin:4px 0;">' + t('t_nap_label') + '</div>' +
          '<div class="choice-grid">' +
            ['40', '20', 'none'].map(function (n) {
              var val = n === 'none' ? 'none' : n + 'm';
              var active = activeStudent.nap === val;
              return '<button type="button" class="choice-btn' + (active ? ' is-selected' : '') + '" data-action="set-nap" data-val="' + val + '">' +
                '<span>' + t('t_nap_' + n) + '</span>' +
                (active ? '<i data-lucide="circle-check" style="width:17px;height:17px;color:var(--teal);"></i>' : '') +
              '</button>';
            }).join('') +
          '</div>' +

          '<div style="font-size:12px;font-weight:800;color:var(--navy);">' + t('t_tags_label') + '</div>' +
          '<div class="tag-row">' +
            ['water', 'happy', 'shared'].map(function (tg) {
              var on = activeStudent.tags.indexOf(tg) !== -1;
              return '<button type="button" class="tag-chip' + (on ? ' is-on' : '') + '" data-action="toggle-care-tag" data-tag="' + tg + '">' + t('t_tag_' + tg) + '</button>';
            }).join('') +
          '</div>' +

          '<div class="note-input-row">' +
            '<input id="careNoteInput" type="text" placeholder="' + t('t_note_placeholder') + '" value="' + (activeStudent.note || '').replace(/"/g, '&quot;') + '">' +
            '<button type="button" class="note-save-btn" data-action="save-care-note">' + t('t_note_save') + '</button>' +
          '</div>' +
        '</div>' +
        (activeStudent.meal && activeStudent.nap ? '<button type="button" class="btn-teal" data-action="set-teacher-tab" data-tab="grading">' + t('t_next_to_grade') + '</button>' : '');
    } else if (tab === 'grading') {
      var isSbg = state.gradingConfig.framework === 'sbg';
      var gm = computeGradeMetrics(activeStudent);
      var gName = state.lang === 'en' ? activeStudent.en.split(' ')[0] : activeStudent.ar.split(' ')[0];

      bodyHtml =
        studentPillsHtml() +
        '<div class="card">' +
          '<div class="card-head">' +
            '<span class="card-title"><i data-lucide="graduation-cap"></i><span>' + t('t_grade_header') + ' — ' + gName + '</span></span>' +
          '</div>' +
          '<div class="fw-pills">' +
            '<button type="button" class="fw-pill' + (isSbg ? ' is-active' : '') + '" data-action="set-fw" data-fw="sbg">' + t('t_fw_sbg') + '</button>' +
            '<button type="button" class="fw-pill' + (!isSbg ? ' is-active' : '') + '" data-action="set-fw" data-fw="eyfs">' + t('t_fw_eyfs') + '</button>' +
          '</div>' +

          '<div class="drop-toggle-row">' +
            '<span>' + t('t_drop_lowest_label') + '</span>' +
            '<button type="button" class="toggle-switch' + (state.gradingConfig.dropLowest ? ' is-on' : '') + '" data-action="toggle-drop-lowest" role="switch" aria-checked="' + state.gradingConfig.dropLowest + '"></button>' +
          '</div>' +

          '<div style="font-size:13px;font-weight:800;color:var(--navy);">' + t('t_stars_label') + '</div>' +
          '<div class="stars-row">' +
            [1, 2, 3, 4, 5].map(function (st) {
              return '<button type="button" class="star-btn' + (activeStudent.stars >= st ? ' is-lit' : '') + '" data-action="set-stars" data-val="' + st + '">★</button>';
            }).join('') +
            '<span style="font-size:13px;font-weight:800;color:var(--navy);margin-inline-start:4px;">' + (activeStudent.stars || 0) + ' ' + t('t_stars_val') + '</span>' +
          '</div>' +

          '<div style="font-size:13px;font-weight:800;color:var(--navy);margin-bottom:6px;">' + t('t_phonics_label') + '</div>' +
          (isSbg
            ? '<div class="rubric-grid">' +
                [1, 2, 3, 4].map(function (sc) {
                  var sel = activeStudent.phonicsScore === sc;
                  return '<button type="button" class="rubric-btn' + (sel ? ' is-selected' : '') + '" data-action="set-phonics" data-val="' + sc + '">' + t('t_sbg_' + sc) + '</button>';
                }).join('') +
              '</div>'
            : '<div class="rubric-grid">' +
                '<button type="button" class="rubric-btn' + (activeStudent.phonicsScore === 2 ? ' is-selected' : '') + '" data-action="set-phonics" data-val="2">' + t('t_eyfs_emerging') + '</button>' +
                '<button type="button" class="rubric-btn' + (activeStudent.phonicsScore === 3 || activeStudent.phonicsScore === 4 ? ' is-selected' : '') + '" data-action="set-phonics" data-val="3">' + t('t_eyfs_expected') + '</button>' +
              '</div>'
          ) +

          '<div class="engine-box">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
              '<span style="font-weight:800;color:var(--navy);font-size:12px;">' + t('t_engine_title') + '</span>' +
              '<button type="button" class="quick-fill-btn" style="font-size:10.5px;padding:2px 7px;" data-action="reset-scores">' + t('t_engine_reset') + '</button>' +
            '</div>' +
            '<div class="score-chips-row">' +
              gm.all.map(function (v, idx) {
                var isMin = state.gradingConfig.dropLowest && idx === gm.minIdx;
                var isPrior = idx < activeStudent.priorScores.length;
                return '<button type="button" class="sc-chip' + (isMin ? ' is-dropped' : '') + (isPrior ? ' is-editable' : '') + '" ' +
                  (isPrior ? 'data-action="cycle-prior-score" data-idx="' + idx + '" title="Tap to test score"' : 'disabled') + '>' + v + '</button>';
              }).join('') +
            '</div>' +
            '<div class="engine-result ' + (state.gradingConfig.dropLowest ? 'is-good' : 'is-raw') + '">' +
              (state.gradingConfig.dropLowest
                ? t('t_engine_drop_lbl') + ' ' + gm.dropStr + ' — ' + t(gm.levelKey)
                : t('t_engine_raw_lbl') + ' ' + gm.rawStr + ' — ' + t(gm.levelKey)) +
            '</div>' +
          '</div>' +
        '</div>' +
        (activeStudent.phonicsScore !== null ? '<button type="button" class="btn-teal" data-action="set-teacher-tab" data-tab="bus">' + t('t_next_to_bus') + '</button>' : '');
    } else {
      bodyHtml =
        '<div class="card">' +
          '<div class="card-head">' +
            '<span class="card-title"><i data-lucide="bus"></i><span>' + t('t_bus_header') + '</span></span>' +
          '</div>' +
          '<div style="font-size:12px;color:var(--muted);font-weight:700;margin-bottom:8px;">' + t('t_bus_sub') + '</div>' +

          '<button type="button" class="bus-milestone-btn' + (y.bus === 'school' ? ' is-active' : '') + '" data-action="set-bus" data-stage="school">' +
            '<div><strong>' + t('t_bus_btn_school') + '</strong><span>' + t('t_bus_btn_school_sub') + '</span></div>' +
            '<i data-lucide="school" style="color:var(--navy);"></i>' +
          '</button>' +

          '<button type="button" class="bus-milestone-btn' + (y.bus === 'boarded' || y.bus === 'approaching' || y.bus === 'arrived' ? ' is-active' : '') + '" data-action="set-bus" data-stage="boarded">' +
            '<div><strong>' + t('t_bus_btn_boarded') + '</strong><span>' + t('t_bus_btn_boarded_sub') + '</span></div>' +
            '<i data-lucide="bus" style="color:var(--teal);"></i>' +
          '</button>' +

          '<button type="button" class="bus-milestone-btn' + (y.bus === 'approaching' || y.bus === 'arrived' ? ' is-active' : '') + '" data-action="set-bus" data-stage="approaching">' +
            '<div><strong>' + t('t_bus_btn_approaching') + '</strong><span>' + t('t_bus_btn_approaching_sub') + '</span></div>' +
            '<i data-lucide="clock" style="color:var(--amber-ink);"></i>' +
          '</button>' +

          '<button type="button" class="bus-milestone-btn' + (y.bus === 'arrived' ? ' is-active' : '') + '" data-action="set-bus" data-stage="arrived">' +
            '<div><strong>' + t('t_bus_btn_arrived') + '</strong><span>' + t('t_bus_btn_arrived_sub') + '</span></div>' +
            '<i data-lucide="shield-check" style="color:var(--green-ink);"></i>' +
          '</button>' +
        '</div>' +

        '<div class="card" style="background:#EFF6FF;border-color:#BFDBFE;">' +
          '<div style="font-size:14px;font-weight:800;color:var(--navy);margin-bottom:4px;">' + t('t_end_day_title') + '</div>' +
          '<div style="font-size:12.5px;color:var(--ink);font-weight:600;margin-bottom:8px;">' + t('t_end_day_body') + '</div>' +
          '<button type="button" class="btn-primary" style="min-height:42px;font-size:13.5px;' + (state.workdayEnded ? 'background:#16A34A;' : '') + '" data-action="end-workday">' +
            (state.workdayEnded ? t('t_end_day_done') : t('t_end_day_btn')) +
          '</button>' +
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
        '<button type="button" class="topbar-pill" data-action="open-class-summary">' + presentCount + '/4 ' + t('t_present_count_suffix') + '</button>' +
      '</div>' +
      '<div class="phone-body">' + bodyHtml + '</div>' +
      '<nav class="phone-nav cols-4" aria-label="Teacher tabs">' +
        ['attendance', 'care', 'grading', 'bus'].map(function (tb) {
          var icon = tb === 'attendance' ? 'users' : (tb === 'care' ? 'utensils' : (tb === 'grading' ? 'graduation-cap' : 'bus'));
          return '<button type="button" class="pnav-btn' + (tab === tb ? ' is-active' : '') + '" data-action="set-teacher-tab" data-tab="' + tb + '">' +
            '<i data-lucide="' + icon + '"></i><span>' + t('t_tab_' + tb) + '</span>' +
          '</button>';
        }).join('') +
      '</nav>' +
      '<div class="sheet-backdrop" id="tSheetBackdrop" data-action="close-t-sheet"><div class="bottom-sheet" id="tBottomSheet"></div></div>'
    );
  }

  function renderParentOnboardingHtml() {
    var codeValid = state.kyc.code === '482910';
    var canConfirm = codeValid && state.kyc.pdplConsent;
    var digits = (state.kyc.code + '      ').slice(0, 6).split('');

    return (
      '<div class="card" style="text-align:center;">' +
        '<div style="font-size:12px;font-weight:800;color:var(--teal);margin-bottom:3px;">' + t('p_step_label') + '</div>' +
        '<div style="font-size:17px;font-weight:800;color:var(--navy);margin-bottom:3px;">' + t('p_welcome_title') + '</div>' +
        '<div style="font-size:12.5px;color:var(--muted);font-weight:600;">' + t('p_welcome_sub') + '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
          '<span style="font-size:13px;font-weight:800;color:var(--navy);">' + t('p_code_label') + '</span>' +
          '<button type="button" class="quick-fill-btn" data-action="quick-fill-code">' + t('p_quick_fill') + '</button>' +
        '</div>' +
        '<div class="code-slots" id="pCodeSlots" dir="ltr">' +
          digits.map(function (ch, idx) {
            return '<input type="text" inputmode="numeric" maxlength="1" class="code-digit' + (codeValid ? ' is-valid' : '') + '" data-code-idx="' + idx + '" value="' + ch.trim() + '" placeholder="' + '482910'[idx] + '">';
          }).join('') +
        '</div>' +
        '<div class="code-error" id="pCodeError">' + t('p_code_invalid') + '</div>' +
        '<button type="button" class="btn-outline" data-action="open-qr"><i data-lucide="camera"></i><span>' + t('p_scan_qr_btn') + '</span></button>' +
      '</div>' +

      '<div class="verified-card" id="pVerifiedCard" style="' + (codeValid ? '' : 'display:none;') + '">' +
        '<div style="font-size:12px;font-weight:800;color:var(--green-ink);display:flex;align-items:center;gap:6px;margin-bottom:4px;">' +
          '<i data-lucide="circle-check" style="width:16px;height:16px;"></i><span>' + t('p_verified_badge') + '</span>' +
        '</div>' +
        '<div style="font-size:14.5px;font-weight:800;color:var(--navy);margin-bottom:6px;">' + t('p_school_name') + '</div>' +
        '<div style="display:inline-flex;align-items:center;gap:7px;background:#fff;padding:4px 10px;border-radius:999px;font-size:12.5px;font-weight:700;color:var(--navy);">' +
          avatarHtml('youssef.jpg', 'ي', 'Y') + '<span>' + t('p_youssef_chip') + '</span>' +
        '</div>' +
      '</div>' +

      '<div class="card" style="background:#F1F5F9;">' +
        '<div style="font-size:13px;font-weight:800;color:var(--navy);margin-bottom:7px;display:flex;align-items:center;gap:6px;">' +
          '<i data-lucide="lock" style="width:15px;height:15px;color:var(--teal);"></i><span>' + t('p_pdpl_title') + '</span>' +
        '</div>' +
        '<button type="button" class="consent-row' + (state.kyc.pdplConsent ? ' is-checked' : '') + '" data-action="toggle-pdpl" aria-pressed="' + state.kyc.pdplConsent + '">' +
          '<span class="consent-box"><i data-lucide="check"></i></span>' +
          '<span>' + t('p_pdpl_text') + '</span>' +
        '</button>' +
        (state.kyc.pdplConsent ? '<div style="font-size:11px;font-weight:800;color:var(--teal);margin-top:5px;margin-inline-start:30px;">' + t('p_pdpl_ts') + ' ✓</div>' : '') +
        '<button type="button" class="privacy-link-btn" data-action="open-privacy-sheet">' + t('p_privacy_link') + '</button>' +
      '</div>' +

      '<button type="button" class="btn-primary" id="pConfirmBtn" data-action="confirm-kyc"' + (canConfirm ? '' : ' disabled') + '>' +
        t('p_confirm_enter') +
      '</button>'
    );
  }

  function renderParentTodayHtml() {
    var y = getYoussef();
    var attOk = y.attendance === 'present';
    var busSt = y.bus;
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
    } else if (state.latestPush === 'grade' && (y.stars > 0 || y.phonicsScore !== null)) {
      pushClass += ' is-safe';
      pushText = t('p_push_grade');
    } else if (y.meal && y.nap && state.latestPush === 'care') {
      pushClass += ' is-safe';
      pushText = t('p_push_care');
    } else if (attOk) {
      pushClass += ' is-safe';
      pushText = t('p_push_safe');
    }

    var mealKey = y.meal ? 'p_chip_meal_' + y.meal : 'p_chip_meal_pending';
    var napKey = y.nap ? 'p_chip_nap_' + y.nap.replace('m', '') : 'p_chip_nap_pending';

    var step1Class = attOk ? 'is-done' : '';
    var step2Class = (busSt === 'boarded' || busSt === 'approaching' || busSt === 'arrived') ? 'is-done' : '';
    var step3Class = busSt === 'arrived' ? 'is-done' : (busSt === 'approaching' ? 'is-current' : '');

    var gm = computeGradeMetrics(y);
    var hasGrades = y.stars > 0 || y.phonicsScore !== null;
    var isEyfs = state.gradingConfig.framework === 'eyfs';
    var gradeSummary = isEyfs
      ? (y.phonicsScore === 2 ? t('p_card_acad_eyfs_emg') : t('p_card_acad_eyfs_exp'))
      : gm.activeStr + ' / 4.00 — ' + t(gm.levelKey);

    return (
      '<button type="button" class="' + pushClass + '" data-action="set-parent-tab" data-tab="log" style="width:100%;text-align:start;cursor:pointer;">' +
        '<div class="push-head" style="justify-content:space-between;">' +
          '<span style="display:inline-flex;align-items:center;gap:5px;"><i data-lucide="bell" style="width:13px;height:13px;"></i><span>' + t('p_push_title') + '</span></span>' +
          '<span class="sim-chip">' + t('sim_badge') + '</span>' +
        '</div>' +
        '<div class="push-text">' + pushText + '</div>' +
      '</button>' +

      '<div class="card">' +
        '<div class="card-head"><span class="card-title"><i data-lucide="utensils"></i><span>' + t('p_today_care_title') + '</span></span></div>' +
        '<div class="care-chips">' +
          '<span class="care-chip' + (y.meal ? ' is-lit' : '') + '">' + t(mealKey) + '</span>' +
          '<span class="care-chip' + (y.nap ? ' is-lit' : '') + '">' + t(napKey) + '</span>' +
          y.tags.map(function (tg) {
            return '<span class="care-chip is-lit">' + t('t_tag_' + tg) + '</span>';
          }).join('') +
        '</div>' +
        (y.note ? '<div style="margin-top:8px;padding:7px 10px;border-radius:10px;background:#FEF3C7;color:#92400E;font-size:12.5px;font-weight:700;"><strong>' + t('p_teacher_note_prefix') + '</strong> ' + y.note + '</div>' : '') +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head"><span class="card-title"><i data-lucide="bus"></i><span>' + t('p_transit_title') + '</span></span></div>' +
        '<div class="transit-bar">' +
          '<div class="transit-step ' + step1Class + '">' + (step1Class ? '✓ ' : '') + t('p_transit_1') + '</div>' +
          '<div class="transit-step ' + step2Class + '">' + (step2Class ? '✓ ' : '') + t('p_transit_2') + '</div>' +
          '<div class="transit-step ' + step3Class + '">' + (busSt === 'arrived' ? t('p_transit_3_done') : t('p_transit_3')) + '</div>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head"><span class="card-title"><i data-lucide="sparkles"></i><span>' + t('p_quick_grade_title') + '</span></span></div>' +
        (hasGrades
          ? '<div style="font-size:13.5px;font-weight:800;color:var(--green-ink);margin-bottom:7px;">★ ' + (y.stars || 4) + '/5 · ' + gradeSummary + '</div>'
          : '<div style="font-size:12.5px;color:var(--muted);font-weight:600;margin-bottom:8px;">' + t('p_grade_pending') + '</div>'
        ) +
        '<button type="button" class="btn-teal" data-action="set-parent-tab" data-tab="dashboard">' + t('p_open_dash_btn') + '</button>' +
      '</div>'
    );
  }

  function renderParentDashboardHtml() {
    var y = getYoussef();
    var gm = computeGradeMetrics(y);
    var careDone = !!(y.meal && y.nap);
    var isEyfs = state.gradingConfig.framework === 'eyfs';

    var acadLabel = isEyfs
      ? (y.phonicsScore === 2 ? t('p_card_acad_eyfs_emg') : t('p_card_acad_eyfs_exp'))
      : gm.activeStr + ' / 4.00 — ' + t(gm.levelKey);
    var acadWidth = isEyfs ? (y.phonicsScore === 2 ? '58%' : '86%') : gm.pct + '%';
    var acadColor = isEyfs ? (y.phonicsScore === 2 ? '#F59E0B' : '#16A34A') : (gm.activeVal >= 3.0 ? '#16A34A' : '#F59E0B');
    var starsNow = y.stars || 4;
    var careLine = careDone
      ? t('p_chip_meal_' + y.meal) + ' + ' + t('p_chip_nap_' + y.nap.replace('m', ''))
      : t('p_card_care_sub_wait');

    return (
      '<div style="margin-bottom:8px;">' +
        '<div style="font-size:16.5px;font-weight:800;color:var(--navy);">' + t('p_dash_header') + '</div>' +
        '<div style="font-size:12px;color:var(--muted);font-weight:700;">' + t('p_dash_sub') + '</div>' +
      '</div>' +

      '<div class="dash-grid">' +
        '<button type="button" class="card dash-card-btn" data-action="open-dash-detail" data-card="att" style="margin-bottom:0;border-inline-start:5px solid #16A34A;">' +
          '<div class="dash-stat-row">' +
            '<div>' +
              '<div class="card-title"><i data-lucide="shield-check"></i><span>' + t('p_card_att_title') + '</span></div>' +
              '<div style="font-size:11.5px;color:var(--green-ink);font-weight:700;margin-top:3px;">' + t('p_card_att_sub') + '</div>' +
            '</div>' +
            '<div class="dash-big-num">' + t('p_card_att_val') + '</div>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="card dash-card-btn" data-action="open-dash-detail" data-card="care" style="margin-bottom:0;border-inline-start:5px solid var(--teal);">' +
          '<div class="card-title" style="margin-bottom:3px;"><i data-lucide="utensils"></i><span>' + t('p_card_care_title') + '</span></div>' +
          '<div style="font-size:12.5px;font-weight:700;color:var(--ink);">' + careLine + '</div>' +
        '</button>' +

        '<button type="button" class="card dash-card-btn" data-action="open-dash-detail" data-card="beh" style="margin-bottom:0;border-inline-start:5px solid #16A34A;">' +
          '<div class="card-head" style="margin-bottom:2px;">' +
            '<span class="card-title"><i data-lucide="smile"></i><span>' + t('p_card_beh_title') + '</span></span>' +
            '<span style="font-size:12px;font-weight:800;color:#D97706;">' + t('p_card_beh_today') + ' ' + starsNow + '/5 ★</span>' +
          '</div>' +
          '<div class="smiley-strip">' +
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function () {
              return '<span class="smiley-dot"><i data-lucide="smile"></i></span>';
            }).join('') +
          '</div>' +
          '<div style="font-size:12px;font-weight:800;color:var(--navy);">' + gm.coopAvg + ' ' + t('p_card_beh_avg_suffix') + '</div>' +
        '</button>' +

        '<button type="button" class="card dash-card-btn" data-action="open-dash-detail" data-card="acad" style="margin-bottom:0;border-inline-start:5px solid var(--navy);">' +
          '<div class="card-title" style="margin-bottom:3px;"><i data-lucide="book-open"></i><span>' + t('p_card_acad_title') + '</span></div>' +
          '<div style="font-size:13.5px;font-weight:800;color:' + acadColor + ';">' + acadLabel + '</div>' +
          '<div class="prog-track"><div class="prog-fill" style="width:' + acadWidth + ';background:' + acadColor + ';"></div></div>' +
          '<div style="font-size:11.5px;font-weight:700;color:var(--teal);">' + (state.gradingConfig.dropLowest ? t('p_card_acad_badge_on') : t('p_card_acad_badge_off')) + '</div>' +
        '</button>' +

        '<div class="guardrail-pill">' + t('p_guardrail_pill') + '</div>' +
      '</div>'
    );
  }

  function renderParentLogHtml() {
    return (
      '<div style="margin-bottom:10px;">' +
        '<div style="font-size:16.5px;font-weight:800;color:var(--navy);">' + t('p_log_title') + '</div>' +
        '<div style="font-size:12px;color:var(--muted);font-weight:700;">' + t('p_log_sub') + '</div>' +
      '</div>' +
      (state.dayLog.length === 0
        ? '<div class="card" style="text-align:center;color:var(--muted);font-weight:700;">' + t('p_log_empty') + '</div>'
        : state.dayLog.map(function (ev) {
            return (
              '<div class="log-item">' +
                '<div class="log-time">' + (state.lang === 'en' ? ev.timeEn : ev.timeAr) + '</div>' +
                '<div class="log-text">' + t(ev.textKey) + '</div>' +
              '</div>'
            );
          }).join('')
      )
    );
  }

  function renderParentPhone() {
    var stepTime = ['8:00', '8:15', '12:45', '1:30', '2:55', '5:00'][Math.max(0, state.step - 1)];
    var inner = !state.kyc.linked
      ? renderParentOnboardingHtml()
      : (state.parentTab === 'dashboard'
          ? renderParentDashboardHtml()
          : (state.parentTab === 'log' ? renderParentLogHtml() : renderParentTodayHtml()));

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
        '<nav class="phone-nav cols-3" aria-label="Parent tabs">' +
          '<button type="button" class="pnav-btn' + (state.parentTab === 'today' ? ' is-active' : '') + '" data-action="set-parent-tab" data-tab="today">' +
            '<i data-lucide="house"></i><span>' + t('p_nav_today') + '</span>' +
          '</button>' +
          '<button type="button" class="pnav-btn' + (state.parentTab === 'dashboard' ? ' is-active' : '') + '" data-action="set-parent-tab" data-tab="dashboard">' +
            '<i data-lucide="list-checks"></i><span>' + t('p_nav_dashboard') + '</span>' +
          '</button>' +
          '<button type="button" class="pnav-btn' + (state.parentTab === 'log' ? ' is-active' : '') + '" data-action="set-parent-tab" data-tab="log">' +
            '<i data-lucide="history"></i><span>' + t('p_nav_log') + '</span>' +
            (state.unreadLogCount > 0 ? '<span class="pnav-badge">' + state.unreadLogCount + '</span>' : '') +
          '</button>' +
        '</nav>'
      ) : '') +
      '<div class="toast-host" id="pToastHost"></div>' +
      '<div class="sheet-backdrop" id="pSheetBackdrop" data-action="close-sheet"><div class="bottom-sheet" id="pBottomSheet"></div></div>' +
      '<div class="qr-overlay" id="pQrOverlay">' +
        '<div style="width:100%;display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
          '<span style="font-weight:800;">' + t('brand_name') + '</span>' +
          '<span class="sim-chip">' + t('sim_qr_badge') + '</span>' +
          '<button type="button" class="topbar-pill" style="background:transparent;color:#fff;border-color:rgba(255,255,255,0.4);" data-action="close-qr">' + t('p_qr_cancel') + '</button>' +
        '</div>' +
        '<div class="qr-viewfinder"><div class="qr-corner tl"></div><div class="qr-corner tr"></div><div class="qr-corner bl"></div><div class="qr-corner br"></div><div class="qr-scan-line"></div><i data-lucide="qr-code" style="width:96px;height:96px;color:rgba(255,255,255,0.25);"></i></div>' +
        '<p style="text-align:center;font-size:14px;font-weight:700;margin:0;">' + t('p_qr_scanning') + '</p>' +
      '</div>'
    );
  }

  function scaleDualStage() {
    var stage = document.getElementById('dualStage');
    var workspace = document.getElementById('workspaceArea');
    if (!stage || !workspace) return;
    if (document.body.classList.contains('is-embed') || window.innerWidth <= 960) {
      stage.style.transform = '';
      return;
    }
    var availW = workspace.clientWidth - 20;
    var availH = workspace.clientHeight - 16;
    var isDual = state.viewMode === 'dual' || document.body.classList.contains('is-stage');
    var natW = isDual ? 930 : 420;
    var natH = 824;
    var scale = Math.min(availW / natW, availH / natH, 1.08);
    stage.style.transform = 'scale(' + Math.max(0.45, scale) + ')';
  }

  function renderAll() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('mobile-role-parent', state.mobileRole === 'parent');
    document.body.classList.toggle('mobile-role-teacher', state.mobileRole === 'teacher');
    document.body.classList.toggle('view-dual', state.viewMode === 'dual');
    document.body.classList.toggle('view-teacher', state.viewMode === 'teacher');
    document.body.classList.toggle('view-parent', state.viewMode === 'parent');

    document.querySelectorAll('[data-brand]').forEach(function (el) {
      el.textContent = BRAND[state.lang];
    });
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    ['autoPlayBtn', 'stageAutoPlayBtn'].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) {
        var playLbl = state.shortDemo ? t('autoplay_short_btn') : t('autoplay_btn');
        btn.innerHTML = '<i data-lucide="' + (state.autoPlaying ? 'x' : 'play') + '"></i><span>' +
          (state.autoPlaying ? t('autoplay_stop') : playLbl) + '</span>';
      }
    });

    document.querySelectorAll('.timeline-step, .check-step').forEach(function (b) {
      var s = parseInt(b.getAttribute('data-step'), 10);
      b.classList.toggle('is-active', s === state.step);
      b.classList.toggle('is-done', isStepDone(s));
    });

    document.querySelectorAll('[data-step-badge]').forEach(function (b) {
      var s = parseInt(b.getAttribute('data-step-badge'), 10);
      if (isStepDone(s)) b.textContent = t('step_done');
      else if (s === state.step) b.textContent = t('step_next');
      else b.textContent = '';
    });

    document.querySelectorAll('.view-pill').forEach(function (p) {
      p.classList.toggle('is-active', p.getAttribute('data-mode') === state.viewMode);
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
    el.innerHTML = msg + ' <span class="sim-chip" style="margin-inline-start:6px;">' + t('sim_badge') + '</span>';
    host.appendChild(el);
    setTimeout(function () { el.remove(); }, 2200);
  }

  function updateOnboardingCodeUI(fromTyping) {
    var slots = document.getElementById('pCodeSlots');
    var err = document.getElementById('pCodeError');
    var card = document.getElementById('pVerifiedCard');
    var btn = document.getElementById('pConfirmBtn');
    var valid = state.kyc.code === '482910';
    state.kyc.verified = valid;

    if (slots) {
      slots.querySelectorAll('.code-digit').forEach(function (inp) {
        inp.classList.toggle('is-valid', valid);
      });
      if (state.kyc.code.length === 6 && !valid) {
        slots.classList.add('is-error');
        if (fromTyping) {
          slots.classList.remove('is-shake');
          void slots.offsetWidth;
          slots.classList.add('is-shake');
        }
        if (err) err.classList.add('is-visible');
      } else {
        slots.classList.remove('is-error', 'is-shake');
        if (err) err.classList.remove('is-visible');
      }
    }
    if (card) card.style.display = valid ? 'block' : 'none';
    if (btn) btn.disabled = !(valid && state.kyc.pdplConsent);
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
        updateOnboardingCodeUI(true);
      });

      inp.addEventListener('keydown', function (e) {
        var idx = parseInt(inp.getAttribute('data-code-idx'), 10);
        if (e.key === 'Backspace' && !inp.value && idx > 0) {
          inputs[idx - 1].focus();
          inputs[idx - 1].value = '';
          state.kyc.code = inputs.map(function (i) { return i.value; }).join('');
          updateOnboardingCodeUI(false);
        }
      });

      inp.addEventListener('paste', function (e) {
        var txt = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 6);
        if (!txt) return;
        e.preventDefault();
        txt.split('').forEach(function (ch, i) {
          if (inputs[i]) inputs[i].value = ch;
        });
        state.kyc.code = inputs.map(function (i) { return i.value; }).join('');
        updateOnboardingCodeUI(true);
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
    }, 1000);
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
    var seq = state.shortDemo ? [2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6];
    var intervalMs = state.shortDemo ? 6500 : 2200;
    var seqPos = 0;

    state.autoPlaying = true;
    applyStepPreset(seq[0]);
    state.autoPlaying = true;
    triggerSyncPulse();
    renderAll();

    autoPlayTimer = setInterval(function () {
      seqPos += 1;
      if (seqPos >= seq.length) {
        stopAutoPlay();
        renderAll();
        return;
      }
      applyStepPreset(seq[seqPos]);
      state.autoPlaying = true;
      triggerSyncPulse();
      renderAll();
    }, intervalMs);
  }

  function openRealSimModal() {
    var bd = document.getElementById('realSimBackdrop');
    var modal = document.getElementById('realSimModal');
    if (!bd || !modal) return;
    modal.innerHTML =
      '<div class="real-sim-head">' +
        '<div>' +
          '<h3 id="realSimTitle" style="margin:0 0 4px;font-size:18px;color:var(--navy);">' + t('rs_title') + '</h3>' +
          '<p style="margin:0;font-size:13px;font-weight:700;color:var(--muted);">' + t('rs_sub') + '</p>' +
        '</div>' +
        '<button type="button" class="topbar-pill" data-action="close-real-sim">' + t('p_close') + '</button>' +
      '</div>' +
      '<div class="real-sim-grid">' +
        '<div class="rs-col">' +
          '<h4>' + t('rs_real_title') + '</h4>' +
          '<ul><li>' + t('rs_real_1') + '</li><li>' + t('rs_real_2') + '</li><li>' + t('rs_real_3') + '</li><li>' + t('rs_real_4') + '</li></ul>' +
        '</div>' +
        '<div class="rs-col is-sim">' +
          '<h4>' + t('rs_sim_title') + '</h4>' +
          '<ul><li>' + t('rs_sim_1') + '</li><li>' + t('rs_sim_2') + '</li><li>' + t('rs_sim_3') + '</li><li>' + t('rs_sim_4') + '</li></ul>' +
        '</div>' +
        '<div class="rs-col is-test">' +
          '<h4>' + t('rs_test_title') + '</h4>' +
          '<ul><li>' + t('rs_test_1') + '</li><li>' + t('rs_test_2') + '</li></ul>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="btn-primary" data-action="close-real-sim">' + t('p_close') + '</button>';
    bd.classList.add('is-open');
  }

  function openParentSheet(html) {
    var bd = document.getElementById('pSheetBackdrop');
    var sh = document.getElementById('pBottomSheet');
    if (!bd || !sh) return;
    sh.innerHTML = html;
    bd.classList.add('is-open');
    if (window.lucide) window.lucide.createIcons();
  }

  function openTeacherSheet(html) {
    var bd = document.getElementById('tSheetBackdrop');
    var sh = document.getElementById('tBottomSheet');
    if (!bd || !sh) return;
    sh.innerHTML = html;
    bd.classList.add('is-open');
    if (window.lucide) window.lucide.createIcons();
  }

  document.addEventListener('click', function (e) {
    if (e.target.id === 'pSheetBackdrop' || e.target.id === 'tSheetBackdrop' || e.target.id === 'realSimBackdrop') {
      e.target.classList.remove('is-open');
      return;
    }
    var trg = e.target.closest('[data-action]');
    if (!trg) return;
    var act = trg.getAttribute('data-action');
    var y = getYoussef();
    var activeStudent = getStudent();

    switch (act) {
      case 'open-real-sim':
        openRealSimModal();
        break;
      case 'close-real-sim': {
        var rsb = document.getElementById('realSimBackdrop');
        if (rsb) rsb.classList.remove('is-open');
        break;
      }
      case 'jump-step':
        stopAutoPlay();
        applyStepPreset(parseInt(trg.getAttribute('data-step'), 10));
        triggerSyncPulse();
        renderAll();
        break;
      case 'next-step':
        stopAutoPlay();
        var next = state.step < 6 ? state.step + 1 : 1;
        applyStepPreset(next);
        triggerSyncPulse();
        renderAll();
        break;
      case 'set-view-mode':
        state.viewMode = trg.getAttribute('data-mode');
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
        if (state.parentTab === 'log') state.unreadLogCount = 0;
        renderAll();
        break;
      case 'select-student':
        state.activeStudentId = trg.getAttribute('data-id');
        renderAll();
        break;
      case 'quick-fill-code':
        state.kyc.code = '482910';
        state.kyc.verified = true;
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
          y.linked = true;
          state.step = Math.max(state.step, 2);
          pushDayLog('kyc', '8:00 ص', '8:00 AM', 'p_log_kyc');
          triggerSyncPulse();
          renderAll();
          showToast(t('p_toast_linked'));
        }
        break;
      case 'toggle-student-att': {
        var st = getStudent(trg.getAttribute('data-id'));
        if (st.attendance === 'pending') st.attendance = 'present';
        else if (st.attendance === 'present') st.attendance = 'late';
        else if (st.attendance === 'late') st.attendance = 'absent';
        else st.attendance = 'present';

        if (st.id === 'youssef' && st.attendance === 'present') {
          if (!state.kyc.linked) {
            state.kyc.code = '482910';
            state.kyc.verified = true;
            state.kyc.pdplConsent = true;
            state.kyc.linked = true;
            y.linked = true;
            pushDayLog('kyc', '8:00 ص', '8:00 AM', 'p_log_kyc');
          }
          state.step = Math.max(state.step, 2);
          state.latestPush = 'safe';
          pushDayLog('present', '8:15 ص', '8:15 AM', 'p_log_present');
        }
        triggerSyncPulse();
        renderAll();
        break;
      }
      case 'mark-all-present':
        state.students.forEach(function (st) { st.attendance = 'present'; });
        if (!state.kyc.linked) {
          state.kyc.code = '482910';
          state.kyc.verified = true;
          state.kyc.pdplConsent = true;
          state.kyc.linked = true;
          y.linked = true;
          pushDayLog('kyc', '8:00 ص', '8:00 AM', 'p_log_kyc');
        }
        state.step = Math.max(state.step, 2);
        state.latestPush = 'safe';
        pushDayLog('present', '8:15 ص', '8:15 AM', 'p_log_present');
        triggerSyncPulse();
        renderAll();
        break;
      case 'set-meal':
        activeStudent.meal = trg.getAttribute('data-val');
        if (activeStudent.id === 'youssef') {
          if (!state.kyc.linked) { state.kyc.linked = true; y.linked = true; state.kyc.code = '482910'; state.kyc.pdplConsent = true; }
          state.step = Math.max(state.step, 3);
          state.latestPush = 'care';
          pushDayLog('care', '12:45 م', '12:45 PM', 'p_log_care');
        }
        triggerSyncPulse();
        renderAll();
        break;
      case 'set-nap':
        activeStudent.nap = trg.getAttribute('data-val');
        if (activeStudent.id === 'youssef') {
          if (!state.kyc.linked) { state.kyc.linked = true; y.linked = true; state.kyc.code = '482910'; state.kyc.pdplConsent = true; }
          state.step = Math.max(state.step, 3);
          state.latestPush = 'care';
          pushDayLog('care', '12:45 م', '12:45 PM', 'p_log_care');
        }
        triggerSyncPulse();
        renderAll();
        break;
      case 'toggle-care-tag': {
        var tg = trg.getAttribute('data-tag');
        var idx = activeStudent.tags.indexOf(tg);
        if (idx === -1) activeStudent.tags.push(tg);
        else activeStudent.tags.splice(idx, 1);
        triggerSyncPulse();
        renderAll();
        break;
      }
      case 'save-care-note': {
        var inp = document.getElementById('careNoteInput');
        if (inp) {
          activeStudent.note = inp.value.trim();
          triggerSyncPulse();
          renderAll();
          showToast(t('t_note_saved_toast'));
        }
        break;
      }
      case 'set-fw':
        state.gradingConfig.framework = trg.getAttribute('data-fw');
        triggerSyncPulse();
        renderAll();
        break;
      case 'toggle-drop-lowest':
        state.gradingConfig.dropLowest = !state.gradingConfig.dropLowest;
        triggerSyncPulse();
        renderAll();
        break;
      case 'set-stars':
        activeStudent.stars = parseInt(trg.getAttribute('data-val'), 10);
        if (activeStudent.id === 'youssef') {
          if (!state.kyc.linked) { state.kyc.linked = true; y.linked = true; state.kyc.code = '482910'; state.kyc.pdplConsent = true; }
          state.step = Math.max(state.step, 4);
          state.latestPush = 'grade';
          pushDayLog('grade', '1:30 م', '1:30 PM', 'p_log_grade');
        }
        triggerSyncPulse();
        renderAll();
        break;
      case 'set-phonics':
        activeStudent.phonicsScore = parseInt(trg.getAttribute('data-val'), 10);
        if (activeStudent.id === 'youssef') {
          if (!state.kyc.linked) { state.kyc.linked = true; y.linked = true; state.kyc.code = '482910'; state.kyc.pdplConsent = true; }
          state.step = Math.max(state.step, 4);
          state.latestPush = 'grade';
          pushDayLog('grade', '1:30 م', '1:30 PM', 'p_log_grade');
        }
        triggerSyncPulse();
        renderAll();
        break;
      case 'cycle-prior-score': {
        var sIdx = parseInt(trg.getAttribute('data-idx'), 10);
        var curVal = activeStudent.priorScores[sIdx];
        activeStudent.priorScores[sIdx] = curVal >= 4 ? 1 : curVal + 1;
        triggerSyncPulse();
        renderAll();
        break;
      }
      case 'reset-scores':
        activeStudent.priorScores = activeStudent.id === 'youssef' ? [3, 3, 1, 4] : [4, 3, 4, 4];
        activeStudent.phonicsScore = 3;
        triggerSyncPulse();
        renderAll();
        break;
      case 'set-bus': {
        var stg = trg.getAttribute('data-stage');
        if (!state.kyc.linked) { state.kyc.linked = true; y.linked = true; state.kyc.code = '482910'; state.kyc.pdplConsent = true; }
        y.attendance = 'present';
        y.bus = stg;
        state.step = Math.max(state.step, 5);
        state.latestPush = 'bus_' + stg;
        if (stg === 'boarded') pushDayLog('bus_boarded', '2:30 م', '2:30 PM', 'p_log_bus_boarded');
        if (stg === 'approaching') pushDayLog('bus_approaching', '2:55 م', '2:55 PM', 'p_log_bus_approaching');
        if (stg === 'arrived') pushDayLog('bus_arrived', '3:15 م', '3:15 PM', 'p_log_bus_arrived');
        triggerSyncPulse();
        renderAll();
        break;
      }
      case 'end-workday':
        if (!state.kyc.linked) { state.kyc.linked = true; y.linked = true; state.kyc.code = '482910'; state.kyc.pdplConsent = true; }
        y.attendance = 'present';
        state.workdayEnded = true;
        state.step = 6;
        state.parentTab = 'dashboard';
        pushDayLog('end_day', '5:00 م', '5:00 PM', 'p_log_end_day');
        triggerSyncPulse();
        renderAll();
        showToast(t('t_end_day_done'));
        break;
      case 'open-class-summary': {
        var pCnt = state.students.filter(function (s) { return s.attendance === 'present'; }).length;
        var cCnt = state.students.filter(function (s) { return s.meal && s.nap; }).length;
        var gCnt = state.students.filter(function (s) { return s.phonicsScore !== null; }).length;
        openTeacherSheet(
          '<h3 style="margin:0 0 10px;font-size:17px;color:var(--navy);">' + t('t_class_summary_title') + '</h3>' +
          '<div style="display:flex;flex-direction:column;gap:8px;font-size:14px;margin-bottom:14px;">' +
            '<div><strong>' + t('t_class_summary_att') + '</strong> ' + pCnt + ' / 4</div>' +
            '<div><strong>' + t('t_class_summary_care') + '</strong> ' + cCnt + ' / 4</div>' +
            '<div><strong>' + t('t_class_summary_grade') + '</strong> ' + gCnt + ' / 4</div>' +
            '<div><strong>' + t('t_class_summary_bus') + '</strong> ' + y.bus.toUpperCase() + '</div>' +
          '</div>' +
          '<button type="button" class="btn-primary" data-action="close-t-sheet">' + t('p_close') + '</button>'
        );
        break;
      }
      case 'open-privacy-sheet':
        openParentSheet(
          '<h3 style="margin:0 0 8px;font-size:17px;color:var(--navy);">' + t('p_privacy_sheet_title') + '</h3>' +
          '<p style="margin:0 0 14px;font-size:14px;color:var(--ink);">' + t('p_privacy_sheet_body') + '</p>' +
          '<button type="button" class="btn-primary" data-action="close-sheet">' + t('p_close') + '</button>'
        );
        break;
      case 'open-pdpl-sheet':
        openParentSheet(
          '<h3 style="margin:0 0 8px;font-size:17px;color:var(--navy);">' + t('p_pdpl_sheet_title') + '</h3>' +
          '<p style="margin:0 0 14px;font-size:14px;color:var(--ink);">' + t('p_pdpl_sheet_body') + '</p>' +
          '<button type="button" class="btn-primary" data-action="close-sheet">' + t('p_close') + '</button>'
        );
        break;
      case 'open-dash-detail': {
        var card = trg.getAttribute('data-card');
        var gmD = computeGradeMetrics(y);
        var title = '';
        var body = '';
        if (card === 'att') {
          title = t('p_card_att_title');
          body = t('p_detail_att_body');
        } else if (card === 'care') {
          title = t('p_card_care_title');
          body = (y.meal && y.nap ? t('p_chip_meal_' + y.meal) + ' · ' + t('p_chip_nap_' + y.nap.replace('m', '')) : t('p_card_care_sub_wait')) +
            (y.note ? '<br><br><strong>' + t('p_teacher_note_prefix') + '</strong> ' + y.note : '');
        } else if (card === 'beh') {
          title = t('p_card_beh_title');
          body = t('p_detail_beh_body') + '<br><br><strong>' + gmD.coopAvg + ' ' + t('p_card_beh_avg_suffix') + '</strong>';
        } else {
          title = t('p_card_acad_title');
          body = t('p_detail_acad_body_prefix') + ' <strong>[' + gmD.all.join(', ') + ']</strong><br>' +
            t('t_engine_raw_lbl') + ' <strong>' + gmD.rawStr + '</strong><br>' +
            t('t_engine_drop_lbl') + ' <strong>' + gmD.dropStr + ' — ' + t(gmD.levelKey) + '</strong>';
        }
        openParentSheet(
          '<h3 style="margin:0 0 8px;font-size:17px;color:var(--navy);">' + title + '</h3>' +
          '<p style="margin:0 0 14px;font-size:14px;color:var(--ink);line-height:1.55;">' + body + '</p>' +
          '<button type="button" class="btn-primary" data-action="close-sheet">' + t('p_close') + '</button>'
        );
        break;
      }
      case 'close-sheet': {
        var bdc = document.getElementById('pSheetBackdrop');
        if (bdc) bdc.classList.remove('is-open');
        break;
      }
      case 'close-t-sheet': {
        var tbd = document.getElementById('tSheetBackdrop');
        if (tbd) tbd.classList.remove('is-open');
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

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var rsb = document.getElementById('realSimBackdrop');
      if (rsb && rsb.classList.contains('is-open')) rsb.classList.remove('is-open');
      var psb = document.getElementById('pSheetBackdrop');
      if (psb && psb.classList.contains('is-open')) psb.classList.remove('is-open');
      var tsb = document.getElementById('tSheetBackdrop');
      if (tsb && tsb.classList.contains('is-open')) tsb.classList.remove('is-open');
    }
  });

  window.addEventListener('resize', scaleDualStage);

  applyQueryParams();
  renderAll();
})();
