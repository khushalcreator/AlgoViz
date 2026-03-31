// ═════════════════════════════════════
//  main.js — App router & page init
// ═════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {

  // ── Initialize subsystems ──
  Controller.init();

  let currentAlgo = 'bubble';
  let currentArr  = [];
  let isRunning   = false;

  // ── Generate data & draw ──
  function generate() {
    let size = parseInt(document.getElementById('size-slider').value);
    Stats.reset();
    Utils.clearLog();

    const cat = Math.floor(size);

    if (currentAlgo === 'nqueens') {
      currentArr = Array(Math.min(12, Math.max(4, size % 10 + 4))).fill(-1); // N between 4 and 12
      window.GridRenderer._resize();
      window.GridRenderer.drawGrid(currentArr.map(col => {
        let r = Array(currentArr.length).fill(0);
        if (col !== -1) r[col] = 1; else r.fill(0);
        return r;
      }), 'nqueens');
      Stats.setTotal('?');
    }
    else if (currentAlgo === 'sudoku') {
      // 9x9 empty board + random puzzle
      currentArr = [
        [5,3,0, 0,7,0, 0,0,0],
        [6,0,0, 1,9,5, 0,0,0],
        [0,9,8, 0,0,0, 0,6,0],
        [8,0,0, 0,6,0, 0,0,3],
        [4,0,0, 8,0,3, 0,0,1],
        [7,0,0, 0,2,0, 0,0,6],
        [0,6,0, 0,0,0, 2,8,0],
        [0,0,0, 4,1,9, 0,0,5],
        [0,0,0, 0,8,0, 0,7,9]
      ];
      window.GridRenderer._resize();
      window.GridRenderer.drawGrid(currentArr, 'sudoku');
      Stats.setTotal('?');
    }
    else if (currentAlgo === 'bfs' || currentAlgo === 'dfs') {
      // Make a simple graph
      const nodes = [
        { id:0, x:0.2, y:0.2 }, { id:1, x:0.5, y:0.1 }, { id:2, x:0.8, y:0.2 },
        { id:3, x:0.2, y:0.5 }, { id:4, x:0.5, y:0.5 }, { id:5, x:0.8, y:0.5 },
        { id:6, x:0.2, y:0.8 }, { id:7, x:0.5, y:0.8 }, { id:8, x:0.8, y:0.8 }
      ];
      const edges = [
        { u:0, v:1 }, { u:1, v:2 }, { u:0, v:3 }, { u:1, v:4 },
        { u:2, v:5 }, { u:3, v:4 }, { u:4, v:5 }, { u:3, v:6 },
        { u:4, v:7 }, { u:5, v:8 }, { u:6, v:7 }, { u:7, v:8 }
      ];
      currentArr = { nodes, edges };
      window.GraphRenderer._resize();
      window.GraphRenderer.drawGraph(nodes, edges);
      Stats.setTotal('?');
    }
    else {
      // Sorting
      currentArr = Utils.randomArray(size);
      window.BarRenderer._resize();
      window.BarRenderer.drawBars(currentArr, new Array(size).fill(Utils.colors.unsorted));
      Stats.setTotal(Math.floor(size * size / 2));
    }
  }

  // ── Navigate to an algorithm ──
  function navigateTo(algoKey) {
    if (isRunning) return;
    currentAlgo = algoKey;

    // Sidebar active state
    document.querySelectorAll('.algo-item').forEach(i => i.classList.remove('active'));
    const activeItem = document.querySelector(`.algo-item[data-algo="${algoKey}"]`);
    if (activeItem) {
      activeItem.classList.add('active');
      // Open parent category
      const parent = activeItem.closest('details');
      if (parent) parent.open = true;
    }

    // Update right panel
    renderCode(algoKey);

    // Fresh array
    generate();
  }

  // ── Sidebar clicks ──
  document.querySelectorAll('.algo-item').forEach(item => {
    item.addEventListener('click', () => navigateTo(item.dataset.algo));
  });

  // ── Sidebar search ──
  document.getElementById('search-input').addEventListener('input', e => {
    const q = e.target.value.toLowerCase().trim();
    document.querySelectorAll('.algo-item').forEach(item => {
      const match = item.textContent.toLowerCase().includes(q);
      item.style.display = match ? '' : 'none';
    });
    // Auto-open categories with matching items
    document.querySelectorAll('.algo-category').forEach(cat => {
      const hasVisible = [...cat.querySelectorAll('.algo-item')].some(i => i.style.display !== 'none');
      cat.open = hasVisible;
    });
  });

  // ── Controls events ──
  window.addEventListener('generate', generate);
  window.addEventListener('reset',    generate);
  window.addEventListener('size-changed', generate);

  // ── PLAY ──
  window.addEventListener('play', async () => {
    if (isRunning) return;
    isRunning = true;
    Stats.reset();
    Utils.clearLog();

    const arr     = [...currentArr]; // work on a copy so reset = regenerate
    const sortArr = currentArr;      // visualizer modifies this in-place

    try {
      switch (currentAlgo) {
        case 'bubble':
          await visualizeBubbleSort(sortArr, window.BarRenderer, Controller, Stats);
          break;
        case 'selection':
          await visualizeSelectionSort(sortArr, window.BarRenderer, Controller, Stats);
          break;
        case 'insertion':
          await visualizeInsertionSort(sortArr, window.BarRenderer, Controller, Stats);
          break;
        case 'merge':
          await visualizeMergeSort(sortArr, window.BarRenderer, Controller, Stats);
          break;
        case 'quick':
          await visualizeQuickSort(sortArr, window.BarRenderer, Controller, Stats);
          break;
        case 'heap':
          await visualizeHeapSort(sortArr, window.BarRenderer, Controller, Stats);
          break;
        case 'nqueens':
          await visualizeNQueens(sortArr, window.GridRenderer, Controller, Stats);
          break;
        case 'sudoku':
          await visualizeSudoku(sortArr, window.GridRenderer, Controller, Stats);
          break;
        case 'bfs':
          await visualizeBFS(sortArr, window.GraphRenderer, Controller, Stats);
          break;
        case 'dfs':
          await visualizeDFS(sortArr, window.GraphRenderer, Controller, Stats);
          break;
        default:
          Utils.log(`Visualization for "${currentAlgo}" coming soon!`, 'back');
      }
    } catch (e) {
      console.error('Visualization error:', e);
    }

    isRunning = false;
    Controller.playing = false;
    document.getElementById('btn-play').textContent = '▶ Play';
    document.getElementById('btn-play').classList.remove('paused');

    // Show quiz on sort completion
    setTimeout(() => window.dispatchEvent(new Event('show-quiz')), 800);
  });

  // ── Quiz ──
  window.addEventListener('show-quiz', () => {
    if (window.QuizEngine) window.QuizEngine.show(currentAlgo);
  });

  // ── Leaderboard ──
  window.addEventListener('show-leaderboard', () => {
    document.getElementById('leaderboard-modal').classList.remove('hidden');
  });
  const closeLB = document.getElementById('close-leaderboard');
  if (closeLB) closeLB.addEventListener('click', () => {
    document.getElementById('leaderboard-modal').classList.add('hidden');
  });

  // ── Close quiz modal ──
  const closeQuiz = document.getElementById('close-quiz');
  if (closeQuiz) closeQuiz.addEventListener('click', () => {
    document.getElementById('quiz-modal').classList.add('hidden');
  });

  // ── Boot ──
  navigateTo('bubble');
});
