// ═════════════════════════════════════
//  controls.js — Playback state manager
// ═════════════════════════════════════
const Controller = {
  playing: false,
  speed: 50,

  init() {
    document.getElementById('speed-slider').addEventListener('input', e => {
      this.speed = parseInt(e.target.value);
    });

    document.getElementById('btn-play').addEventListener('click', () => {
      if (this.playing) {
        // Pause
        this.playing = false;
        document.getElementById('btn-play').textContent = '▶ Play';
        document.getElementById('btn-play').classList.remove('paused');
      } else {
        this.playing = true;
        document.getElementById('btn-play').textContent = '⏸ Pause';
        document.getElementById('btn-play').classList.add('paused');
        window.dispatchEvent(new Event('play'));
      }
    });

    document.getElementById('btn-reset').addEventListener('click', () => {
      this.playing = false;
      document.getElementById('btn-play').textContent = '▶ Play';
      document.getElementById('btn-play').classList.remove('paused');
      window.dispatchEvent(new Event('reset'));
    });

    document.getElementById('btn-generate').addEventListener('click', () => {
      this.playing = false;
      document.getElementById('btn-play').textContent = '▶ Play';
      document.getElementById('btn-play').classList.remove('paused');
      window.dispatchEvent(new Event('generate'));
    });

    const sizeSlider = document.getElementById('size-slider');
    if (sizeSlider) {
      sizeSlider.addEventListener('input', e => {
        document.getElementById('size-val').textContent = e.target.value;
        window.dispatchEvent(new CustomEvent('size-changed', { detail: { size: parseInt(e.target.value) } }));
      });
    }

    // Language selector dropdown
    const langSelector = document.getElementById('lang-selector');
    if (langSelector) {
      langSelector.addEventListener('change', (e) => {
         const newLang = e.target.value;
         if (window.renderCode && typeof currentAlgoKey !== 'undefined') {
            window.renderCode(currentAlgoKey, newLang);
         }
      });
    }

    // Tab switching
    document.querySelectorAll('.code-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        if (tab.dataset.tab === undefined) return; // "+" button handled separately
        document.querySelectorAll('.code-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
        tab.classList.add('active');
        const target = document.getElementById('tab-' + tab.dataset.tab);
        if (target) target.classList.remove('hidden');
      });
    });

    // Quiz tab button
    const quizTabBtn = document.getElementById('quiz-tab-btn');
    if (quizTabBtn) {
      quizTabBtn.addEventListener('click', () => {
        window.dispatchEvent(new Event('show-quiz'));
      });
    }

    // Clear log
    const clearLog = document.getElementById('clear-log');
    if (clearLog) {
      clearLog.addEventListener('click', () => Utils.clearLog());
    }

    // Leaderboard btn in header (if exists)
    const lbBtn = document.getElementById('leaderboard-btn');
    if (lbBtn) lbBtn.addEventListener('click', () => window.dispatchEvent(new Event('show-leaderboard')));

    // Fullscreen
    const fsBtn = document.getElementById('fullscreen-btn');
    if (fsBtn) fsBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    });
  },

  // Delay in ms based on speed (1=slowest, 100=fastest)
  getDelay() {
    return Math.max(10, 1010 - this.speed * 10);
  }
};

window.Controller = Controller;
