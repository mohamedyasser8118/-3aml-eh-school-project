(function () {
  'use strict';

  var BRAND = { en: '3aml eh', ar: 'عامل ايه' };
  var CONFIG = {
    contactQR: '3aml eh (عامل ايه) — Egypt KG & Play School Pilot | ITI Business Workshop'
  };

  var BUDGETS = [45, 45, 50, 70, 50, 55, 60, 45]; // 7:00 Total = 420s exact
  var MODES = {
    '7min': {
      slides: [1, 2, 3, 4, 5, 6, 7, 8],
      budgets: [45, 45, 50, 70, 50, 55, 60, 45],
      ranges: ['0:00–0:45', '0:45–1:30', '1:30–2:20', '2:20–3:30', '3:30–4:20', '4:20–5:15', '5:15–6:15', '6:15–7:00'],
      totalBudget: 420,
      totalStr: '07:00',
      cues: { half: 210, halfEnd: 235, halfLabel: '3:30 · Halfway Cue', final: 375, finalLabel: '6:15 · Final 45s Cue' }
    },
    '3min': {
      slides: [1, 2, 3, 4, 5, 7, 8],
      budgets: [20, 25, 25, 45, 25, 25, 15],
      ranges: ['0:00–0:20', '0:20–0:45', '0:45–1:10', '1:10–1:55', '1:55–2:20', '2:20–2:45', '2:45–3:00'],
      totalBudget: 180,
      totalStr: '03:00',
      cues: { half: 90, halfEnd: 110, halfLabel: '1:30 · Halfway Cue', final: 150, finalLabel: '2:30 · Final 30s Cue' }
    }
  };

  var params = new URLSearchParams(window.location.search);
  var isPresenter = params.get('presenter') !== null;
  var isPrintMode = params.get('print') === '1';

  var allSlideEls = Array.from(document.querySelectorAll('.slide'));
  var appendixSlides = allSlideEls.filter(function (s) { return s.getAttribute('data-appendix') === 'true'; });
  var mainSlideMap = {};
  allSlideEls.forEach(function (s) {
    if (s.getAttribute('data-appendix') !== 'true') {
      mainSlideMap[parseInt(s.getAttribute('data-slide'), 10)] = s;
    }
  });

  function loadInitialMode() {
    var qMode = params.get('mode');
    if (qMode === '3min' || qMode === '7min') {
      try { localStorage.setItem('3amleh_pitch_mode', qMode); } catch (e) {}
      return qMode;
    }
    try {
      var saved = localStorage.getItem('3amleh_pitch_mode');
      if (saved === '3min' || saved === '7min') return saved;
    } catch (e) {}
    return '7min';
  }

  var activeMode = loadInitialMode();
  var currentSlideEl = mainSlideMap[1];
  var lastMainSlideEl = mainSlideMap[1];

  var timerRunning = false;
  var totalElapsed = 0;
  var slideElapsed = 0;
  var timerInterval = null;
  var presenterPopup = null;
  var slide4StageLoaded = false;
  var slide5Counted = false;
  var timerEnabled = true;

  function activeMainEls() {
    return MODES[activeMode].slides.map(function (num) { return mainSlideMap[num]; }).filter(Boolean);
  }

  function isAppendixEl(el) {
    return !!(el && el.getAttribute('data-appendix') === 'true');
  }

  function currentBudget() {
    if (!currentSlideEl || isAppendixEl(currentSlideEl)) return 0;
    var num = parseInt(currentSlideEl.getAttribute('data-slide'), 10);
    var cfg = MODES[activeMode];
    var idx = cfg.slides.indexOf(num);
    return idx >= 0 ? cfg.budgets[idx] : 45;
  }

  function applyBrand() {
    document.querySelectorAll('[data-brand]').forEach(function (el) {
      el.textContent = BRAND.en;
    });
    document.querySelectorAll('[data-brand-ar]').forEach(function (el) {
      el.textContent = BRAND.ar;
    });
  }

  function scaleDeck() {
    var deck = document.getElementById('deck');
    var viewport = document.getElementById('stageViewport');
    if (!deck || !viewport || isPresenter || isPrintMode) return;
    var vw = viewport.clientWidth || window.innerWidth;
    var vh = viewport.clientHeight || window.innerHeight;
    var scale = Math.min(vw / 1920, vh / 1080);
    deck.style.transform = 'translate(-50%, -50%) scale(' + scale + ')';
  }

  function fmtSec(sec) {
    var abs = Math.abs(Math.floor(sec));
    var m = Math.floor(abs / 60);
    var s = String(abs % 60).padStart(2, '0');
    return (sec < 0 ? '-' : '') + m + ':' + s;
  }

  function fmtPad(sec) {
    var abs = Math.max(0, Math.floor(sec));
    var m = String(Math.floor(abs / 60)).padStart(2, '0');
    var s = String(abs % 60).padStart(2, '0');
    return m + ':' + s;
  }

  function getMilestoneCue(elapsed) {
    var c = MODES[activeMode].cues;
    if (elapsed >= c.final) return c.finalLabel;
    if (elapsed >= c.half && elapsed < c.halfEnd) return c.halfLabel;
    return '';
  }

  function applyModeToSlideChrome() {
    var cfg = MODES[activeMode];
    var mainEls = activeMainEls();
    mainEls.forEach(function (el, idx) {
      var timeEl = el.querySelector('[data-slide-time]');
      if (timeEl) {
        timeEl.innerHTML = '<i data-lucide="clock"></i> ' + fmtSec(cfg.budgets[idx]) + ' · ' + cfg.ranges[idx];
      }
      var countEl = el.querySelector('[data-slide-count]');
      if (countEl) {
        countEl.textContent = 'Slide ' + (idx + 1) + ' / ' + mainEls.length;
      }
    });

    var modeBtn = document.getElementById('dockModeBtn');
    if (modeBtn) {
      modeBtn.querySelector('span').textContent = activeMode === '3min' ? 'Mode: 3:00 (M)' : 'Mode: 7:00 (M)';
      modeBtn.classList.toggle('is-amber', activeMode === '3min');
      modeBtn.classList.toggle('is-teal', activeMode === '7min');
    }

    var s4 = document.getElementById('slide4StageIframe');
    if (s4) {
      var targetSrc = activeMode === '3min' ? '../app/index.html?stage=1&step=2&demo=short' : '../app/index.html?stage=1&step=2';
      s4.setAttribute('data-src', targetSrc);
      if (slide4StageLoaded) s4.src = targetSrc;
    }

    if (window.lucide) window.lucide.createIcons();
  }

  function updateHud() {
    var hud = document.getElementById('timerHud');
    var slideLeftEl = document.getElementById('hudSlideLeft');
    var totalEl = document.getElementById('hudTotal');
    var cueEl = document.getElementById('hudCue');
    var toggleBtn = document.getElementById('hudToggleBtn');
    var cfg = MODES[activeMode];
    if (!hud || !slideLeftEl || !totalEl) return;

    if (isAppendixEl(currentSlideEl)) {
      slideLeftEl.textContent = 'Q&A Mode';
      totalEl.textContent = fmtPad(totalElapsed) + ' / ' + cfg.totalStr;
      hud.classList.remove('is-warn', 'is-over');
      if (cueEl) cueEl.style.display = 'none';
      if (toggleBtn) toggleBtn.textContent = timerRunning ? 'Pause' : 'Start';
      return;
    }

    var rem = currentBudget() - slideElapsed;
    slideLeftEl.textContent = rem >= 0 ? fmtSec(rem) + ' left' : fmtSec(Math.abs(rem)) + ' over';
    totalEl.textContent = fmtPad(totalElapsed) + ' / ' + cfg.totalStr;
    if (toggleBtn) toggleBtn.textContent = timerRunning ? 'Pause' : 'Start';

    var cue = getMilestoneCue(totalElapsed);
    if (cueEl) {
      cueEl.textContent = cue;
      cueEl.style.display = cue ? 'inline-block' : 'none';
    }

    hud.classList.remove('is-warn', 'is-over');
    if (rem < 0) hud.classList.add('is-over');
    else if (rem <= 8) hud.classList.add('is-warn');
  }

  function startTimer() {
    if (timerRunning) return;
    timerRunning = true;
    clearInterval(timerInterval);
    timerInterval = setInterval(function () {
      if (!isAppendixEl(currentSlideEl)) {
        totalElapsed += 1;
        slideElapsed += 1;
      }
      updateHud();
      syncPresenter();
    }, 1000);
    updateHud();
    syncPresenter();
  }

  function pauseTimer() {
    timerRunning = false;
    clearInterval(timerInterval);
    updateHud();
    syncPresenter();
  }

  function resetTimer() {
    pauseTimer();
    totalElapsed = 0;
    slideElapsed = 0;
    updateHud();
    syncPresenter();
  }

  function getNotesForEl(el) {
    if (!el) return '';
    var sel = activeMode === '3min' ? 'aside.notes.notes-3min' : 'aside.notes.notes-7min';
    var aside = el.querySelector(sel) || el.querySelector('aside.notes');
    return aside ? aside.textContent.trim() : '';
  }

  function getTitleForEl(el) {
    if (!el) return '';
    var h = el.querySelector('.slide-title');
    return h ? h.textContent.trim() : 'Slide ' + el.getAttribute('data-slide');
  }

  function slideLabelForEl(el) {
    if (!el) return '';
    if (isAppendixEl(el)) {
      var aId = el.getAttribute('data-slide');
      return 'Appendix ' + aId + ' / A' + appendixSlides.length;
    }
    var mainEls = activeMainEls();
    var idx = mainEls.indexOf(el);
    return 'Slide ' + (idx + 1) + ' / ' + mainEls.length;
  }

  function updateNotesDrawer() {
    var titleEl = document.getElementById('notesSlideTitle');
    var bodyEl = document.getElementById('notesDrawerBody');
    if (titleEl) titleEl.textContent = slideLabelForEl(currentSlideEl) + ' (' + activeMode + ') — ' + getTitleForEl(currentSlideEl);
    if (bodyEl) bodyEl.textContent = getNotesForEl(currentSlideEl);
  }

  function loadSlide4Stage() {
    if (slide4StageLoaded || isPrintMode) return;
    slide4StageLoaded = true;
    var ifr = document.getElementById('slide4StageIframe');
    if (ifr && ifr.getAttribute('data-src')) {
      ifr.src = ifr.getAttribute('data-src');
    }
  }

  function animateSlide5Counters() {
    if (slide5Counted) return;
    slide5Counted = true;
    var slide5 = mainSlideMap[5];
    if (!slide5) return;
    slide5.querySelectorAll('[data-count-to]').forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-count-to'));
      var prefix = el.getAttribute('data-prefix') || '';
      var suffix = el.getAttribute('data-suffix') || '';
      var decimals = parseInt(el.getAttribute('data-decimals') || '2', 10);
      var start = performance.now();
      var dur = 750;
      function tick(now) {
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function renderQR() {
    var qrEl = document.getElementById('slide8Qr');
    if (!qrEl || qrEl.dataset.rendered) return;
    if (typeof window.qrcode === 'function') {
      var q = window.qrcode(0, 'M');
      q.addData(CONFIG.contactQR);
      q.make();
      qrEl.innerHTML = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
      qrEl.dataset.rendered = '1';
    }
  }

  function syncPresenter() {
    if (isPresenter) return;
    if (presenterPopup && !presenterPopup.closed) {
      presenterPopup.postMessage({
        type: 'state',
        slideKey: currentSlideEl ? currentSlideEl.getAttribute('data-slide') : '1',
        mode: activeMode,
        totalElapsed: totalElapsed,
        slideElapsed: slideElapsed,
        running: timerRunning
      }, '*');
    }
  }

  function goToSlideEl(targetEl, fromUserNav) {
    if (!targetEl) return;
    if (!isAppendixEl(targetEl)) {
      lastMainSlideEl = targetEl;
    }
    if (fromUserNav && !timerRunning && targetEl !== currentSlideEl && !isAppendixEl(targetEl)) {
      startTimer();
    }
    if (targetEl !== currentSlideEl) {
      slideElapsed = 0;
    }
    currentSlideEl = targetEl;

    allSlideEls.forEach(function (s) {
      var active = s === currentSlideEl;
      s.classList.toggle('is-active', active);
      s.classList.remove('is-entering');
      if (active && fromUserNav) {
        void s.offsetWidth;
        s.classList.add('is-entering');
      }
    });

    var prog = document.getElementById('deckProgressFill');
    if (prog) {
      if (isAppendixEl(currentSlideEl)) {
        prog.style.width = '100%';
      } else {
        var mainEls = activeMainEls();
        var mIdx = Math.max(0, mainEls.indexOf(currentSlideEl));
        prog.style.width = (((mIdx + 1) / mainEls.length) * 100) + '%';
      }
    }

    var dockCount = document.getElementById('dockSlideCount');
    if (dockCount) {
      dockCount.textContent = slideLabelForEl(currentSlideEl);
    }

    var appBtn = document.getElementById('dockAppendixBtn');
    if (appBtn) {
      appBtn.classList.toggle('is-amber', isAppendixEl(currentSlideEl));
    }

    var slideKey = currentSlideEl.getAttribute('data-slide');
    var targetHash = '#/' + slideKey;
    if (window.location.hash !== targetHash && !isPresenter && !isPrintMode) {
      history.replaceState(null, '', targetHash);
    }

    if (slideKey === '4') loadSlide4Stage();
    if (slideKey === '5' && fromUserNav) animateSlide5Counters();
    if (slideKey === '8') renderQR();

    updateNotesDrawer();
    updateHud();
    syncPresenter();
  }

  function stepRelative(delta, fromUserNav) {
    if (isAppendixEl(currentSlideEl)) {
      var aIdx = appendixSlides.indexOf(currentSlideEl);
      var nextA = Math.max(0, Math.min(appendixSlides.length - 1, aIdx + delta));
      goToSlideEl(appendixSlides[nextA], fromUserNav);
      return;
    }
    var mainEls = activeMainEls();
    var mIdx = mainEls.indexOf(currentSlideEl);
    if (mIdx === -1) mIdx = 0;
    var nextM = Math.max(0, Math.min(mainEls.length - 1, mIdx + delta));
    goToSlideEl(mainEls[nextM], fromUserNav);
  }

  function findSlideByKey(key) {
    for (var i = 0; i < allSlideEls.length; i++) {
      if (allSlideEls[i].getAttribute('data-slide') === key) return allSlideEls[i];
    }
    return null;
  }

  function parseHash() {
    var m = window.location.hash.match(/^#\/(A\d+|\d+)$/i);
    if (m) {
      var key = m[1].toUpperCase();
      var el = findSlideByKey(key);
      if (el) {
        if (!isAppendixEl(el) && activeMainEls().indexOf(el) === -1) {
          return mainSlideMap[5];
        }
        return el;
      }
    }
    return mainSlideMap[1];
  }

  function toggleMode() {
    activeMode = activeMode === '7min' ? '3min' : '7min';
    try { localStorage.setItem('3amleh_pitch_mode', activeMode); } catch (e) {}
    resetTimer();
    applyModeToSlideChrome();
    if (!isAppendixEl(currentSlideEl) && activeMainEls().indexOf(currentSlideEl) === -1) {
      goToSlideEl(mainSlideMap[5], false);
    } else {
      goToSlideEl(currentSlideEl, false);
    }
  }

  function toggleAppendix() {
    if (isAppendixEl(currentSlideEl)) {
      goToSlideEl(lastMainSlideEl || mainSlideMap[8], true);
    } else {
      goToSlideEl(appendixSlides[0], true);
    }
  }

  function isOverlayOpen(id) {
    var el = document.getElementById(id);
    return el && el.classList.contains('is-open');
  }

  function openDemoOverlay() {
    var ov = document.getElementById('demoOverlay');
    var ifr = document.getElementById('liveDemoIframe');
    if (!ov || !ifr) return;
    var demoUrl = activeMode === '3min' ? '../app/index.html?stage=1&step=2&demo=short' : '../app/index.html?stage=1&step=1';
    if (ifr.getAttribute('src') !== demoUrl) ifr.src = demoUrl;
    ov.classList.add('is-open');
  }

  function closeDemoOverlay() {
    var ov = document.getElementById('demoOverlay');
    if (ov) ov.classList.remove('is-open');
  }

  function buildThumbCard(s, idxLabel) {
    var card = document.createElement('div');
    card.className = 'overview-card' + (s === currentSlideEl ? ' is-current' : '');
    card.setAttribute('data-jump-key', s.getAttribute('data-slide'));

    var thumb = document.createElement('div');
    thumb.className = 'overview-thumb';

    var inner = document.createElement('div');
    inner.className = 'overview-thumb-inner';
    var clone = s.cloneNode(true);
    clone.classList.add('is-active');
    clone.classList.remove('is-entering');
    clone.style.position = 'relative';
    clone.style.opacity = '1';
    clone.style.visibility = 'visible';
    clone.querySelectorAll('iframe').forEach(function (ifr) {
      var ph = document.createElement('div');
      ph.style.cssText = 'width:100%;height:100%;background:#1B365D;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:34px;border-radius:20px;';
      ph.textContent = "Live MVP — A Day in Youssef's Life";
      ifr.replaceWith(ph);
    });
    inner.appendChild(clone);
    thumb.appendChild(inner);

    var lbl = document.createElement('div');
    lbl.className = 'overview-label';
    lbl.textContent = idxLabel + '. ' + getTitleForEl(s);

    card.appendChild(thumb);
    card.appendChild(lbl);

    requestAnimationFrame(function () {
      var w = thumb.clientWidth || 320;
      inner.style.transform = 'scale(' + (w / 1920) + ')';
    });
    return card;
  }

  function toggleOverview() {
    var ov = document.getElementById('overviewOverlay');
    var mainGrid = document.getElementById('overviewMainGrid');
    var appGrid = document.getElementById('overviewAppGrid');
    var mainLbl = document.getElementById('overviewMainLabel');
    if (!ov || !mainGrid || !appGrid) return;
    var opening = !ov.classList.contains('is-open');
    if (opening) {
      if (mainLbl) {
        mainLbl.textContent = 'Active Pitch Slides (' + (activeMode === '3min' ? '3:00 Workshop Mode · 7 Slides' : '7:00 Full Pitch Mode · 8 Slides') + ')';
      }
      mainGrid.innerHTML = '';
      activeMainEls().forEach(function (s, i) {
        mainGrid.appendChild(buildThumbCard(s, String(i + 1)));
      });
      appGrid.innerHTML = '';
      appendixSlides.forEach(function (s) {
        appGrid.appendChild(buildThumbCard(s, s.getAttribute('data-slide')));
      });
    }
    ov.classList.toggle('is-open', opening);
  }

  function toggleNotes() {
    var d = document.getElementById('notesDrawer');
    if (d) d.classList.toggle('is-open');
  }

  function toggleHelp() {
    var h = document.getElementById('helpOverlay');
    if (h) h.classList.toggle('is-open');
  }

  function setTimerVisible(show) {
    timerEnabled = show;
    var hud = document.getElementById('timerHud');
    var addBtn = document.getElementById('addTimerBtn');
    if (hud) hud.classList.toggle('is-hidden', !show);
    if (addBtn) addBtn.style.display = show ? 'none' : 'inline-flex';
  }

  function toggleHud() {
    setTimerVisible(!timerEnabled);
  }

  function toggleDock() {
    var dock = document.getElementById('controlDock');
    var restore = document.getElementById('restoreDockBtn');
    if (!dock) return;
    var hiding = !dock.classList.contains('is-hidden');
    dock.classList.toggle('is-hidden', hiding);
    if (restore) restore.classList.toggle('is-visible', hiding);
    requestAnimationFrame(scaleDeck);
  }

  function updateFullscreenBtn() {
    var btn = document.getElementById('fullscreenBtn');
    if (!btn) return;
    var isFs = !!document.fullscreenElement;
    btn.innerHTML = '<i data-lucide="' + (isFs ? 'minimize' : 'maximize') + '"></i><span>' +
      (isFs ? 'Exit FS' : 'Fullscreen (F)') + '</span>';
    if (window.lucide) window.lucide.createIcons();
    requestAnimationFrame(scaleDeck);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen && document.exitFullscreen();
    }
  }

  function openPresenter() {
    var url = window.location.href.split('#')[0].split('?')[0] + '?presenter&mode=' + activeMode;
    presenterPopup = window.open(url, '3aml_eh_presenter', 'width=1140,height=780');
    setTimeout(syncPresenter, 450);
  }

  function renderPresenterView() {
    document.body.classList.add('is-presenter');
    var idxEl = document.getElementById('pSlideIdx');
    var curEl = document.getElementById('pCurrentTitle');
    var nextEl = document.getElementById('pNextTitle');
    var notesEl = document.getElementById('pNotes');
    var sTimerEl = document.getElementById('pSlideTimer');
    var tTimerEl = document.getElementById('pTotalTimer');
    var cueEl = document.getElementById('pCueBadge');

    function paint(slideKey, mode, tEl, sEl) {
      if (mode && MODES[mode]) activeMode = mode;
      var el = findSlideByKey(String(slideKey)) || mainSlideMap[1];
      currentSlideEl = el;
      var mainEls = activeMainEls();
      var mIdx = mainEls.indexOf(el);
      var budget = currentBudget();

      if (idxEl) idxEl.textContent = slideLabelForEl(el) + (budget ? ' (' + fmtSec(budget) + ')' : ' (Q&A)');
      if (curEl) curEl.textContent = getTitleForEl(el);
      if (nextEl) {
        if (isAppendixEl(el)) {
          var aIdx = appendixSlides.indexOf(el);
          nextEl.textContent = aIdx + 1 < appendixSlides.length ? getTitleForEl(appendixSlides[aIdx + 1]) : 'End of Q&A Appendix';
        } else {
          nextEl.textContent = mIdx + 1 < mainEls.length ? getTitleForEl(mainEls[mIdx + 1]) : 'End of Pitch (Press A for Q&A)';
        }
      }
      if (notesEl) notesEl.textContent = getNotesForEl(el);
      var rem = budget - sEl;
      if (sTimerEl) sTimerEl.textContent = isAppendixEl(el) ? 'Q&A' : (rem >= 0 ? fmtSec(rem) + ' left' : fmtSec(Math.abs(rem)) + ' over');
      if (tTimerEl) tTimerEl.textContent = fmtPad(tEl) + ' / ' + MODES[activeMode].totalStr;
      if (cueEl) {
        var c = getMilestoneCue(tEl);
        cueEl.textContent = c || 'On Pace (' + activeMode + ')';
      }
    }

    paint('1', activeMode, 0, 0);

    window.addEventListener('message', function (ev) {
      if (ev.data && ev.data.type === 'state') {
        paint(ev.data.slideKey, ev.data.mode, ev.data.totalElapsed, ev.data.slideElapsed);
      }
    });

    document.getElementById('pPrevBtn').addEventListener('click', function () {
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage({ type: 'step', delta: -1 }, '*');
      }
    });

    document.getElementById('pNextBtn').addEventListener('click', function () {
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage({ type: 'step', delta: 1 }, '*');
      }
    });
  }

  function setupPrintMode() {
    document.documentElement.classList.add('is-print');
    document.body.classList.add('is-print');
    renderQR();
    var ifr = document.getElementById('slide4StageIframe');
    if (ifr) {
      var banner = document.createElement('div');
      banner.style.cssText = 'width:100%;height:100%;background:linear-gradient(135deg,#0B1F3A 0%,#1B365D 65%,#0F5C5A 100%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:30px;text-align:center;';
      banner.innerHTML =
        '<div style="font-size:20px;font-weight:800;color:#2DD4BF;letter-spacing:0.06em;">INTERACTIVE DUAL-ROLE MVP WALKTHROUGH (APP/INDEX.HTML)</div>' +
        '<div style="font-size:38px;font-weight:800;">3aml eh (عامل ايه) — A Day in Youssef’s Life (8:00 AM → 5:00 PM)</div>' +
        '<div style="font-size:22px;color:#CBD5E1;max-width:1280px;line-height:1.45;">Side-by-side <strong>Ms. Salma’s Teacher Portal</strong> &amp; <strong>Nour’s Arabic Parent App</strong>: Code 482910 PDPL Consent → Safe Arrival (8:15 AM) → Meal &amp; 40m Nap (12:45 PM) → Drop-Lowest Grading 2.80 → 3.25 Proficient (1:30 PM) → Manual Bus Alerts (2:30/2:55 PM) → 96% Visual Dashboard (5:00 PM).</div>';
      ifr.replaceWith(banner);
    }
  }

  if (isPresenter) {
    applyBrand();
    applyModeToSlideChrome();
    renderPresenterView();
    return;
  }

  if (isPrintMode) {
    applyBrand();
    applyModeToSlideChrome();
    setupPrintMode();
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  window.addEventListener('message', function (ev) {
    if (ev.data && ev.data.type === 'step' && typeof ev.data.delta === 'number') {
      stepRelative(ev.data.delta, true);
    }
  });

  window.addEventListener('resize', scaleDeck);
  document.addEventListener('fullscreenchange', updateFullscreenBtn);
  if (window.ResizeObserver) {
    var vpObs = document.getElementById('stageViewport');
    if (vpObs) {
      new ResizeObserver(scaleDeck).observe(vpObs);
    }
  }
  window.addEventListener('hashchange', function () {
    goToSlideEl(parseHash(), false);
  });

  document.addEventListener('keydown', function (e) {
    if (isOverlayOpen('demoOverlay')) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDemoOverlay();
      }
      return;
    }

    if (e.key === 'Escape') {
      if (isOverlayOpen('overviewOverlay')) toggleOverview();
      else if (isOverlayOpen('helpOverlay')) toggleHelp();
      else if (isOverlayOpen('notesDrawer')) toggleNotes();
      else if (isAppendixEl(currentSlideEl)) goToSlideEl(lastMainSlideEl || mainSlideMap[1], true);
      return;
    }

    if (e.key === '?' || (e.shiftKey && e.key === '/')) {
      e.preventDefault();
      toggleHelp();
      return;
    }

    var k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ' || k === 'Enter') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON' && (k === 'Enter' || k === ' ')) {
        return;
      }
      e.preventDefault();
      stepRelative(1, true);
    } else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || k === 'Backspace') {
      e.preventDefault();
      stepRelative(-1, true);
    } else if (k === 'Home') {
      e.preventDefault();
      goToSlideEl(activeMainEls()[0], true);
    } else if (k === 'End') {
      e.preventDefault();
      var m = activeMainEls();
      goToSlideEl(m[m.length - 1], true);
    } else if (k === 'm' || k === 'M') {
      toggleMode();
    } else if (k === 'a' || k === 'A') {
      toggleAppendix();
    } else if (k === 'n' || k === 'N') {
      toggleNotes();
    } else if (k === 'o' || k === 'O') {
      toggleOverview();
    } else if (k === 'f' || k === 'F') {
      toggleFullscreen();
    } else if (k === 'p' || k === 'P') {
      openPresenter();
    } else if (k === 't' || k === 'T') {
      if (timerRunning) pauseTimer(); else startTimer();
    } else if (k === 'r' || k === 'R') {
      resetTimer();
    } else if (k === 'h' || k === 'H') {
      toggleHud();
    } else if (k === 'b' || k === 'B') {
      toggleDock();
    }
  });

  document.getElementById('stageViewport').addEventListener('click', function (e) {
    if (e.target.closest('button, a, .timer-hud, .notes-drawer, .overlay-modal, .s4-stage-frame')) return;
    var xRatio = e.clientX / window.innerWidth;
    if (xRatio >= 0.8) stepRelative(1, true);
    else if (xRatio <= 0.2) stepRelative(-1, true);
  });

  var touchStartX = null;
  document.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  document.addEventListener('touchend', function (e) {
    if (touchStartX === null || isOverlayOpen('demoOverlay')) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 55) {
      if (dx < 0) stepRelative(1, true);
      else stepRelative(-1, true);
    }
  }, { passive: true });

  document.getElementById('hudToggleBtn').addEventListener('click', function () {
    if (timerRunning) pauseTimer(); else startTimer();
  });
  document.getElementById('hudResetBtn').addEventListener('click', resetTimer);
  document.getElementById('removeTimerBtn').addEventListener('click', function () { setTimerVisible(false); });
  document.getElementById('addTimerBtn').addEventListener('click', function () { setTimerVisible(true); });
  document.getElementById('dockPrevBtn').addEventListener('click', function () { stepRelative(-1, true); });
  document.getElementById('dockNextBtn').addEventListener('click', function () { stepRelative(1, true); });
  document.getElementById('dockModeBtn').addEventListener('click', toggleMode);
  document.getElementById('dockAppendixBtn').addEventListener('click', toggleAppendix);
  document.getElementById('dockOverviewBtn').addEventListener('click', toggleOverview);
  document.getElementById('dockPresenterBtn').addEventListener('click', openPresenter);
  document.getElementById('fullscreenBtn').addEventListener('click', toggleFullscreen);
  document.getElementById('dockHelpBtn').addEventListener('click', toggleHelp);
  document.getElementById('hideDockBtn').addEventListener('click', toggleDock);
  document.getElementById('restoreDockBtn').addEventListener('click', toggleDock);
  document.getElementById('hudNotesBtn').addEventListener('click', toggleNotes);
  document.getElementById('notesCloseBtn').addEventListener('click', toggleNotes);
  document.getElementById('liveDemoOpenBtn').addEventListener('click', openDemoOverlay);
  document.getElementById('demoCloseBtn').addEventListener('click', closeDemoOverlay);
  document.getElementById('helpCloseBtn').addEventListener('click', toggleHelp);

  document.getElementById('overviewOverlay').addEventListener('click', function (e) {
    var card = e.target.closest('[data-jump-key]');
    if (!card) return;
    var key = card.getAttribute('data-jump-key');
    toggleOverview();
    goToSlideEl(findSlideByKey(key), true);
  });

  applyBrand();
  applyModeToSlideChrome();
  scaleDeck();
  if (window.lucide) window.lucide.createIcons();
  goToSlideEl(parseHash(), false);
  requestAnimationFrame(function () {
    document.body.classList.add('is-ready');
  });
})();
