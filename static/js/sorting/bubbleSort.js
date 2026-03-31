window.visualizeBubbleSort = async (arr, renderer, controller, stats) => {
  const n = arr.length;
  const colors = new Array(n).fill(Utils.colors.unsorted);

  Utils.log(`Starting Bubble Sort on ${n} elements`, 'comp');
  Utils.logSep();

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (!controller.playing) return;
      highlightLine(5); // if arr[j] > arr[j+1]
      stats.addComp();
      stats.addStep();

      // Highlight comparing pair
      colors[j]     = Utils.colors.compare;
      colors[j + 1] = Utils.colors.compare;
      renderer.drawBars(arr, colors);
      await Utils.sleep(controller.getDelay());

      if (arr[j] > arr[j + 1]) {
        highlightLine(7); // swap
        stats.addSwap();
        Utils.log(`Swap: arr[${j}]=${arr[j]} ↔ arr[${j+1}]=${arr[j+1]}`, 'swap');
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

        colors[j]     = Utils.colors.swap;
        colors[j + 1] = Utils.colors.swap;
        renderer.drawBars(arr, colors);
        await Utils.sleep(controller.getDelay());
      }

      colors[j]     = Utils.colors.unsorted;
      colors[j + 1] = Utils.colors.unsorted;
    }
    // Mark sorted position
    colors[n - 1 - i] = Utils.colors.sorted;
    Utils.log(`Pass ${i + 1} complete → position ${n-1-i} sorted`, 'done');
  }
  colors[0] = Utils.colors.sorted;

  Utils.logSep();
  Utils.log('✓ Bubble Sort complete!', 'done');
  renderer.drawBars(arr, colors);
};
