window.visualizeNQueens = async (board, renderer, controller, stats) => {
  const n = board.length;
  let solutionCount = 0;
  const allSolutions = [];

  Utils.log(`Starting N-Queens Solver for N=${n} — finding ALL solutions...`, 'comp');
  Utils.logSep();

  // Build a highlight map for the current board state
  const buildHighlights = (tryRow, tryCol, valid) => {
    const hl = {};
    // Highlight placed queens in green
    for (let r = 0; r < n; r++) {
      if (board[r] !== -1 && r !== tryRow) {
        hl[`${r},${board[r]}`] = 'rgba(46, 204, 113, 0.45)';
      }
    }
    // Highlight the cell being tried
    if (tryRow !== undefined && tryCol !== undefined) {
      hl[`${tryRow},${tryCol}`] = valid
        ? 'rgba(52, 152, 219, 0.5)'   // blue = valid placement
        : 'rgba(231, 76, 60, 0.45)';  // red  = conflict
    }
    return hl;
  };

  const renderBoard = (hl = {}) => {
    const matrix = [];
    for (let r = 0; r < n; r++) {
      const row = Array(n).fill(0);
      if (board[r] !== -1) row[board[r]] = 1;
      matrix.push(row);
    }
    renderer.drawGrid(matrix, 'nqueens', hl);
  };

  const isValid = (r, c) => {
    for (let i = 0; i < r; i++) {
      if (board[i] === c || Math.abs(board[i] - c) === Math.abs(r - i)) {
        return false;
      }
    }
    return true;
  };

  // Flash a solved board with a bright highlight before continuing
  const showSolution = async () => {
    solutionCount++;
    allSolutions.push([...board]);

    const hl = {};
    for (let r = 0; r < n; r++) {
      hl[`${r},${board[r]}`] = 'rgba(46, 204, 113, 0.6)';
    }
    renderBoard(hl);

    Utils.logSep();
    Utils.log(`★ Solution #${solutionCount} found!  [${board.join(', ')}]`, 'done');
    // Pause longer so the user can see the completed board
    await Utils.sleep(controller.getDelay() * 4);
  };

  const solve = async (row) => {
    if (!controller.playing) return;

    if (row === n) {
      // Complete placement — record this solution, then keep going
      await showSolution();
      return; // backtrack to find more
    }

    for (let col = 0; col < n; col++) {
      if (!controller.playing) return;
      stats.addStep();

      board[row] = col;
      const valid = isValid(row, col);

      // Show the attempt visually
      renderBoard(buildHighlights(row, col, valid));
      highlightLine(11);
      await Utils.sleep(controller.getDelay());

      if (valid) {
        stats.addComp();
        Utils.log(`Queen placed at [${row}, ${col}]`, 'done');
        await solve(row + 1);
        if (!controller.playing) return;
      }

      // Backtrack
      board[row] = -1;
      renderBoard(buildHighlights());
      highlightLine(14);
      await Utils.sleep(controller.getDelay() / 3);
    }
  };

  await solve(0);

  Utils.logSep();
  if (solutionCount > 0) {
    Utils.log(`✓ Exhaustive search complete — ${solutionCount} solution(s) found for N=${n}.`, 'done');
    // Show the first solution as the resting state
    for (let r = 0; r < n; r++) board[r] = allSolutions[0][r];
    renderBoard(buildHighlights());
  } else {
    Utils.log(`✗ No solutions exist for N=${n}.`, 'swap');
  }
};
