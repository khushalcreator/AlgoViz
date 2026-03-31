// ═════════════════════════════════════
//  gridRenderer.js — Canvas grids
// ═════════════════════════════════════
class GridRenderer {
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

  drawGrid(matrix, type = 'nqueens', highlights = {}) {
    if (!this.ctx || !this.canvas) return;
    const { width, height } = this.canvas;
    const padding = 20;

    this.ctx.clearRect(0, 0, width, height);

    const rows = matrix.length;
    if (rows === 0) return;
    const cols = matrix[0].length;

    // Calculate grid dimensions
    const usableW = width - padding * 2;
    const usableH = height - padding * 2;
    const cellSize = Math.min(usableW / cols, usableH / rows);
    const gridW = cols * cellSize;
    const gridH = rows * cellSize;
    
    const offsetX = (width - gridW) / 2;
    const offsetY = (height - gridH) / 2;

    this.ctx.lineWidth = 1;
    this.ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    this.ctx.font = `${Math.max(14, cellSize * 0.5)}px Roboto`;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';

    // Draw cells
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = offsetX + c * cellSize;
        const y = offsetY + r * cellSize;
        
        // Base background (checkerboard for nqueens)
        if (type === 'nqueens') {
          this.ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.1)';
        } else {
          this.ctx.fillStyle = 'rgba(0,0,0,0.2)'; // Sudoku cell
        }

        // Highlight
        const key = `${r},${c}`;
        if (highlights[key]) {
          this.ctx.fillStyle = highlights[key];
        }

        this.ctx.fillRect(x, y, cellSize, cellSize);
        this.ctx.strokeRect(x, y, cellSize, cellSize);

        // Value
        const val = matrix[r][c];
        if (val !== undefined && val !== null && val !== 0 && val !== -1 && val !== '') {
          this.ctx.fillStyle = 'rgba(255,255,255,0.9)';
          if (type === 'nqueens') {
            this.ctx.fillText('♛', x + cellSize/2, y + cellSize/2);
          } else {
            this.ctx.fillText(val, x + cellSize/2, y + cellSize/2);
          }
        }
      }
    }

    // Sudoku thick borders
    if (type === 'sudoku') {
      this.ctx.lineWidth = 3;
      this.ctx.strokeStyle = 'var(--text-white)';
      for (let i = 0; i <= 9; i += 3) {
        // Vertical lines
        this.ctx.beginPath();
        this.ctx.moveTo(offsetX + i * cellSize, offsetY);
        this.ctx.lineTo(offsetX + i * cellSize, offsetY + gridH);
        this.ctx.stroke();
        // Horizontal lines
        this.ctx.beginPath();
        this.ctx.moveTo(offsetX, offsetY + i * cellSize);
        this.ctx.lineTo(offsetX + gridW, offsetY + i * cellSize);
        this.ctx.stroke();
      }
    }
  }
}

window.GridRenderer = new GridRenderer();
