// ═════════════════════════════════════
//  stats.js — Live counters & step bar
// ═════════════════════════════════════
class StatsEngine {
  constructor() {
    this.steps = 0;
    this.comps = 0;
    this.swaps = 0;
    this.totalSteps = 0;
  }

  reset() {
    this.steps = 0;
    this.comps = 0;
    this.swaps = 0;
    this.totalSteps = 0;
    this._update();
    this._updateStep();
  }

  setTotal(n) {
    this.totalSteps = n;
  }

  addStep() {
    this.steps++;
    this._update();
    this._updateStep();
  }

  addComp() {
    this.comps++;
    this._update();
  }

  addSwap() {
    this.swaps++;
    this._update();
  }

  _update() {
    const s = document.getElementById('stat-steps');
    const c = document.getElementById('stat-comps');
    const sw = document.getElementById('stat-swaps');
    if (s)  s.textContent  = this.steps;
    if (c)  c.textContent  = this.comps;
    if (sw) sw.textContent = this.swaps;
  }

  _updateStep() {
    const display = document.getElementById('step-display');
    const bar     = document.getElementById('step-progress-bg');
    if (display) display.textContent = `${this.steps} / ${this.totalSteps || '?'}`;
    if (bar && this.totalSteps > 0) {
      bar.style.width = `${Math.min(100, (this.steps / this.totalSteps) * 100)}%`;
    }
  }

  setComplexity(best, avg, worst) {
    const b = document.getElementById('comp-best');
    const a = document.getElementById('comp-avg');
    const w = document.getElementById('comp-worst');
    if (b) b.textContent = best;
    if (a) a.textContent = avg;
    if (w) w.textContent = worst;
  }
}

window.Stats = new StatsEngine();
