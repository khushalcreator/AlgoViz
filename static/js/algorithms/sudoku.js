window.visualizeSudoku = async (board, renderer, controller, stats) => {
  Utils.log('Starting Sudoku Backtracking Solver...', 'comp');
  Utils.logSep();

  const emptyCells = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) emptyCells.push([r, c]);
    }
  }

  // Highlights object
  const hl = {};

  const isValid = async (r, c, num) => {
    stats.addComp();
    for (let i = 0; i < 9; i++) {
      const boxR = 3 * Math.floor(r / 3) + Math.floor(i / 3);
      const boxC = 3 * Math.floor(c / 3) + (i % 3);
      if (board[r][i] === num || board[i][c] === num || board[boxR][boxC] === num) {
        return false;
      }
    }
    return true;
  };

  const solve = async () => {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === 0) {
          
          for (let num = 1; num <= 9; num++) {
            if (!controller.playing) return false;
            stats.addStep();
            
            // Visual step
            board[r][c] = num;
            hl[`${r},${c}`] = 'rgba(231, 76, 60, 0.4)'; // Trying red
            renderer.drawGrid(board, 'sudoku', hl);
            highlightLine(5); // inner loop line
            await Utils.sleep(controller.getDelay() / 2);

            if (await isValid(r, c, num)) {
              hl[`${r},${c}`] = 'rgba(52, 152, 219, 0.4)'; // Valid blue
              renderer.drawGrid(board, 'sudoku', hl);
              await Utils.sleep(controller.getDelay() / 2);
              
              if (await solve()) return true;
              
              // Backtrack
              board[r][c] = 0;
              hl[`${r},${c}`] = 'rgba(241, 196, 15, 0.4)'; // Backtrack yellow
              renderer.drawGrid(board, 'sudoku', hl);
              await Utils.sleep(controller.getDelay() / 2);
            }
          }
          board[r][c] = 0;
          return false;
        }
      }
    }
    return true;
  };

  const success = await solve();
  
  Utils.logSep();
  if (success) {
    Utils.log('✓ Sudoku Solved!', 'done');
    renderer.drawGrid(board, 'sudoku', {}); // Clear highlights
  } else {
    Utils.log('✗ Unsolvable Board', 'swap');
  }
};
