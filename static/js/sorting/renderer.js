// ═════════════════════════════════════
//  renderer.js — Canvas bar chart
// ═════════════════════════════════════
class BarRenderer {
  constructor() {
    this.canvas = document.getElementById('main-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this._resize();
    window.addEventListener('resize', () => this._resize());
  }

  _resize() {
    if (!this.canvas) return;
    const wrap = this.canvas.parentElement;
    this.canvas.width  = wrap.clientWidth  - 20;
    this.canvas.height = wrap.clientHeight - 20;
  }

  drawBars(arr, colors) {
    if (!this.ctx || !this.canvas) return;
    const { width, height } = this.canvas;

    this.ctx.clearRect(0, 0, width, height);

    const padding  = 10;
    const usableW  = width  - padding * 2;
    const usableH  = height - padding * 2;
    const barWidth = usableW / arr.length;
    const maxVal   = Math.max(...arr, 1);

    arr.forEach((val, i) => {
      const barH = (val / maxVal) * usableH;
      const x    = padding + i * barWidth;
      const y    = height - padding - barH;

      // Gradient fill
      const grad = this.ctx.createLinearGradient(x, y, x, height - padding);
      const baseColor = colors[i] || Utils.colors.unsorted;
      grad.addColorStop(0, baseColor);
      grad.addColorStop(1, this._darken(baseColor, 0.5));

      this.ctx.fillStyle = grad;
      this.ctx.beginPath();
      this.ctx.roundRect(x + 1, y, Math.max(barWidth - 2, 1), barH, [3, 3, 0, 0]);
      this.ctx.fill();

      // Value label (only if bars are wide enough)
      if (barWidth > 20) {
        this.ctx.fillStyle = 'rgba(255,255,255,0.7)';
        this.ctx.font = `${Math.min(10, barWidth - 2)}px Roboto`;
        this.ctx.textAlign = 'center';
        this.ctx.fillText(val, x + barWidth / 2, y - 3);
      }
    });
  }

  _darken(hex, factor) {
    let r = parseInt(hex.slice(1, 3), 16);
    let g = parseInt(hex.slice(3, 5), 16);
    let b = parseInt(hex.slice(5, 7), 16);
    r = Math.round(r * factor);
    g = Math.round(g * factor);
    b = Math.round(b * factor);
    return `rgb(${r},${g},${b})`;
  }
}

window.BarRenderer = new BarRenderer();
