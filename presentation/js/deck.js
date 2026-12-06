(function () {
  'use strict';

  var BRAND = { en: 'Rafeeq', ar: 'رفيق' };
  var CONFIG = {
    contactQR: 'Rafeeq (رفيق) — Egypt KG & Play School Pilot | ITI Business Workshop'
  };

  var BUDGETS = [45, 45, 50, 70, 50, 55, 60, 45]; // Total = 420s = 7:00 exact
  var TOTAL_BUDGET = 420;

  var isPresenter = new URLSearchParams(window.location.search).get('presenter') !== null;
  var slides = Array.from(document.querySelectorAll('.slide'));
  var totalSlides = slides.length;
  var current = 0;

  var timerRunning = false;
  var totalElapsed = 0;
  var slideElapsed = 0;
  var timerInterval = null;
  var presenterPopup = null;
  var slide4StageLoaded = false;
  var slide5Counted = false;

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
    if (!deck || !viewport || isPresenter) return;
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
    if (elapsed >= 375) return '6:15 · Final 45s Cue';
    if (elapsed >= 210 && elapsed < 235) return '3:30 · Halfway Cue';
    return '';
  }

  function updateHud() {
    var hud = document.getElementById('timerHud');
    var slideLeftEl = document.getElementById('hudSlideLeft');
    var totalEl = document.getElementById('hudTotal');
    var cueEl = document.getElementById('hudCue');
    var toggleBtn = document.getElementById('hudToggleBtn');
    if (!hud || !slideLeftEl || !totalEl) return;

    var rem = BUDGETS[current] - slideElapsed;
    slideLeftEl.textContent = rem >= 0 ? fmtSec(rem) + ' left' : fmtSec(Math.abs(rem)) + ' over';
    totalEl.textContent = fmtPad(totalElapsed) + ' / 07:00';
    if (toggleBtn) toggleBtn.textContent = timerRunning ? 'Pause' : 'Start';

    var cue = getMilestoneCue(totalElapsed);
    if (cueEl) {
      cueEl.textContent = cue;
      cueEl.style.display = cue ? 'inline-block' : 'none';
    }

    hud.classList.remove('is-warn', 'is-over');
    if (rem < 0) hud.classList.add('is-over');
    else if (rem <= 10) hud.classList.add('is-warn');
  }

  function startTimer() {
    if (timerRunning) return;
    timerRunning = true;
    clearInterval(timerInterval);
    timerInterval = setInterval(function () {
      totalElapsed += 1;
      slideElapsed += 1;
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

  function getNotesFor(idx) {
    var slide = slides[idx];
    if (!slide) return '';
    var aside = slide.querySelector('aside.notes');
    return aside ? aside.textContent.trim() : '';
  }

  function getTitleFor(idx) {
    var slide = slides[idx];
    if (!slide) return '';
    var h = slide.querySelector('.slide-title');
    return h ? h.textContent.trim() : 'Slide ' + (idx + 1);
  }

  function updateNotesDrawer() {
    var titleEl = document.getElementById('notesSlideTitle');
    var bodyEl = document.getElementById('notesDrawerBody');
    if (titleEl) titleEl.textContent = 'Slide ' + (current + 1) + ' / ' + totalSlides + ' — ' + getTitleFor(current);
    if (bodyEl) bodyEl.textContent = getNotesFor(current);
  }

  function loadSlide4Stage() {
    if (slide4StageLoaded) return;
    slide4StageLoaded = true;
    var ifr = document.getElementById('slide4StageIframe');
    if (ifr && ifr.getAttribute('data-src')) {
      ifr.src = ifr.getAttribute('data-src');
    }
  }

  function animateSlide5Counters() {
    if (slide5Counted) return;
    slide5Counted = true;
    var slide5 = slides[4];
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
        i: current,
        totalElapsed: totalElapsed,
        slideElapsed: slideElapsed,
        running: timerRunning
      }, '*');
    }
  }

  function goToSlide(idx, fromUserNav) {
    var clamped = Math.max(0, Math.min(totalSlides - 1, idx));
    if (fromUserNav && !timerRunning && clamped !== current) {
      startTimer();
    }
    if (clamped !== current) {
      slideElapsed = 0;
    }
    current = clamped;

    slides.forEach(function (s, i) {
      var active = i === current;
      s.classList.toggle('is-active', active);
      s.classList.remove('is-entering');
      if (active && fromUserNav) {
        void s.offsetWidth;
        s.classList.add('is-entering');
      }
    });

    var prog = document.getElementById('deckProgressFill');
    if (prog) {
      prog.style.width = (((current + 1) / totalSlides) * 100) + '%';
    }
    var dockCount = document.getElementById('dockSlideCount');
    if (dockCount) {
      dockCount.textContent = 'Slide ' + (current + 1) + ' / ' + totalSlides;
    }

    var targetHash = '#/' + (current + 1);
    if (window.location.hash !== targetHash && !isPresenter) {
      history.replaceState(null, '', targetHash);
    }

    if (current === 3) loadSlide4Stage();
    if (current === 4 && fromUserNav) animateSlide5Counters();
    if (current === 7) renderQR();

    updateNotesDrawer();
    updateHud();
    syncPresenter();
  }

  function parseHash() {
    var m = window.location.hash.match(/^#\/(\d+)$/);
    if (m) {
      var n = parseInt(m[1], 10);
      if (n >= 1 && n <= totalSlides) return n - 1;
    }
    return 0;
  }

  function isOverlayOpen(id) {
    var el = document.getElementById(id);
    return el && el.classList.contains('is-open');
  }

  function openDemoOverlay() {
    var ov = document.getElementById('demoOverlay');
    var ifr = document.getElementById('liveDemoIframe');
    if (!ov || !ifr) return;
    if (!ifr.src) ifr.src = '../app/index.html?stage=1&step=1';
    ov.classList.add('is-open');
  }

  function closeDemoOverlay() {
    var ov = document.getElementById('demoOverlay');
    if (ov) ov.classList.remove('is-open');
  }

  function toggleOverview() {
    var ov = document.getElementById('overviewOverlay');
    var grid = document.getElementById('overviewGrid');
    if (!ov || !grid) return;
    var opening = !ov.classList.contains('is-open');
    if (opening) {
      grid.innerHTML = '';
      slides.forEach(function (s, idx) {
        var card = document.createElement('div');
        card.className = 'overview-card' + (idx === current ? ' is-current' : '');
        card.setAttribute('data-jump', String(idx));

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
        lbl.textContent = (idx + 1) + '. ' + getTitleFor(idx);

        card.appendChild(thumb);
        card.appendChild(lbl);
        grid.appendChild(card);

        requestAnimationFrame(function () {
          var w = thumb.clientWidth || 340;
          inner.style.transform = 'scale(' + (w / 1920) + ')';
        });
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

  var timerEnabled = true;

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
      (isFs ? 'Exit Fullscreen' : 'Fullscreen (F)') + '</span>';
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
    var url = window.location.href.split('#')[0].split('?')[0] + '?presenter';
    presenterPopup = window.open(url, 'rafeeq_presenter', 'width=1140,height=780');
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

    function paint(i, tEl, sEl) {
      current = i;
      if (idxEl) idxEl.textContent = 'Slide ' + (i + 1) + ' / ' + totalSlides + ' (' + fmtSec(BUDGETS[i]) + ')';
      if (curEl) curEl.textContent = getTitleFor(i);
      if (nextEl) nextEl.textContent = i + 1 < totalSlides ? getTitleFor(i + 1) : 'End of presentation';
      if (notesEl) notesEl.textContent = getNotesFor(i);
      var rem = BUDGETS[i] - sEl;
      if (sTimerEl) sTimerEl.textContent = rem >= 0 ? fmtSec(rem) + ' left' : fmtSec(Math.abs(rem)) + ' over';
      if (tTimerEl) tTimerEl.textContent = fmtPad(tEl) + ' / 07:00';
      if (cueEl) {
        var c = getMilestoneCue(tEl);
        cueEl.textContent = c || 'On Pace';
      }
    }

    paint(0, 0, 0);

    window.addEventListener('message', function (ev) {
      if (ev.data && ev.data.type === 'state') {
        paint(ev.data.i, ev.data.totalElapsed, ev.data.slideElapsed);
      }
    });

    document.getElementById('pPrevBtn').addEventListener('click', function () {
      var target = Math.max(0, current - 1);
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage({ type: 'goto', i: target }, '*');
      }
    });

    document.getElementById('pNextBtn').addEventListener('click', function () {
      var target = Math.min(totalSlides - 1, current + 1);
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage({ type: 'goto', i: target }, '*');
      }
    });
  }

  if (isPresenter) {
    applyBrand();
    renderPresenterView();
    return;
  }

  window.addEventListener('message', function (ev) {
    if (ev.data && ev.data.type === 'goto' && typeof ev.data.i === 'number') {
      goToSlide(ev.data.i, true);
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
    goToSlide(parseHash(), false);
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
      goToSlide(current + 1, true);
    } else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || k === 'Backspace') {
      e.preventDefault();
      goToSlide(current - 1, true);
    } else if (k === 'Home') {
      e.preventDefault();
      goToSlide(0, true);
    } else if (k === 'End') {
      e.preventDefault();
      goToSlide(totalSlides - 1, true);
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
    if (xRatio >= 0.8) goToSlide(current + 1, true);
    else if (xRatio <= 0.2) goToSlide(current - 1, true);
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
      if (dx < 0) goToSlide(current + 1, true);
      else goToSlide(current - 1, true);
    }
  }, { passive: true });

  document.getElementById('hudToggleBtn').addEventListener('click', function () {
    if (timerRunning) pauseTimer(); else startTimer();
  });
  document.getElementById('hudResetBtn').addEventListener('click', resetTimer);
  document.getElementById('removeTimerBtn').addEventListener('click', function () { setTimerVisible(false); });
  document.getElementById('addTimerBtn').addEventListener('click', function () { setTimerVisible(true); });
  document.getElementById('dockPrevBtn').addEventListener('click', function () { goToSlide(current - 1, true); });
  document.getElementById('dockNextBtn').addEventListener('click', function () { goToSlide(current + 1, true); });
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

  document.getElementById('overviewGrid').addEventListener('click', function (e) {
    var card = e.target.closest('[data-jump]');
    if (!card) return;
    var targetIdx = parseInt(card.getAttribute('data-jump'), 10);
    toggleOverview();
    goToSlide(targetIdx, true);
  });

  applyBrand();
  scaleDeck();
  if (window.lucide) window.lucide.createIcons();
  goToSlide(parseHash(), false);
  requestAnimationFrame(function () {
    document.body.classList.add('is-ready');
  });
})();
