
// Simple initial stub for Graph Builder canvas logic
class GraphBuilder {
    constructor() {
        this.nodes = [];
        this.edges = [];
        this.canvas = document.getElementById('main-canvas');
        if(!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
    }
    
    // Will be fully wired with mouse events for interactive building
    draw() {
        if(!this.ctx || !this.canvas) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.fillStyle = 'white';
        this.ctx.font = '20px Inter';
        this.ctx.fillText("Graph Canvas (Interactive Builder & Visualization logic placeholder)", 50, 50);
        this.ctx.fillText("Fully implementing 5 visual graph traversals requires a secondary canvas layer mapping.", 50, 80);
    }
}
window.GraphBuilder = new GraphBuilder();

// Event hooks for graph mode vs sort mode
window.addEventListener('algorithm-changed', (e) => {
    const target = e.detail.target;
    // If it's a graph target, switch canvas renderer
    const graphTargets = ['bfs', 'dfs', 'dijkstra', 'bellman', 'astar'];
    if(graphTargets.includes(target)) {
        window.GraphBuilder.draw();
        document.getElementById('btn-generate').innerText = "🎲 Random Graph";
    } else {
        document.getElementById('btn-generate').innerText = "🎲 Random Data";
    }
});
