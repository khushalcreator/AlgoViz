// ═════════════════════════════════════
//  graphRenderer.js — Canvas graphs
// ═════════════════════════════════════
class GraphRenderer {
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

  drawGraph(nodes, edges, nodeColors = {}, edgeColors = {}) {
    if (!this.ctx || !this.canvas) return;
    const { width, height } = this.canvas;

    this.ctx.clearRect(0, 0, width, height);

    // 1. Draw Edges
    this.ctx.lineWidth = 2;
    for (const link of edges) {
      const u = nodes.find(n => n.id === link.u);
      const v = nodes.find(n => n.id === link.v);
      if (!u || !v) continue;

      const edgeKey = `${link.u}-${link.v}`;
      const revKey  = `${link.v}-${link.u}`;
      const color   = edgeColors[edgeKey] || edgeColors[revKey] || 'rgba(255,255,255,0.2)';

      this.ctx.beginPath();
      this.ctx.moveTo(u.x * width, u.y * height);
      this.ctx.lineTo(v.x * width, v.y * height);
      this.ctx.strokeStyle = color;
      this.ctx.stroke();
    }

    // 2. Draw Nodes
    const radius = 18;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.font = '12px Roboto';

    for (const node of nodes) {
      const cx = node.x * width;
      const cy = node.y * height;
      const fill = nodeColors[node.id] || 'var(--bg-sidebar)';

      // Outer circle
      this.ctx.beginPath();
      this.ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
      this.ctx.fillStyle = fill;
      this.ctx.fill();
      this.ctx.lineWidth = 2;
      this.ctx.strokeStyle = 'var(--accent-blue)';
      this.ctx.stroke();

      // Text label
      this.ctx.fillStyle = 'var(--text-white)';
      this.ctx.fillText(node.label || node.id.toString(), cx, cy);
    }
  }
}

window.GraphRenderer = new GraphRenderer();
