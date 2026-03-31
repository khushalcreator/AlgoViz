window.visualizeSelectionSort = async (arr, renderer, controller, stats) => {
  const n = arr.length;
  const colors = new Array(n).fill(Utils.colors.unsorted);
  Utils.log(`Starting Selection Sort on ${n} elements`, 'comp');

  for (let i = 0; i < n; i++) {
    let minIdx = i;
    colors[i] = Utils.colors.current;

    for (let j = i + 1; j < n; j++) {
      if (!controller.playing) return;
      highlightLine(5);
      stats.addComp();
      stats.addStep();
      colors[j] = Utils.colors.compare;
      renderer.drawBars(arr, colors);
      await Utils.sleep(controller.getDelay());

      if (arr[j] < arr[minIdx]) {
        if (minIdx !== i) colors[minIdx] = Utils.colors.unsorted;
        minIdx = j;
        colors[minIdx] = Utils.colors.pivot;
      } else {
        colors[j] = Utils.colors.unsorted;
      }
    }

    if (minIdx !== i) {
      highlightLine(10);
      stats.addSwap();
      Utils.log(`Swap arr[${i}]=${arr[i]} ↔ min arr[${minIdx}]=${arr[minIdx]}`, 'swap');
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }

    colors[minIdx] = Utils.colors.unsorted;
    colors[i]      = Utils.colors.sorted;
    Utils.log(`Position ${i} sorted: ${arr[i]}`, 'done');
    renderer.drawBars(arr, colors);
  }

  Utils.logSep();
  Utils.log('✓ Selection Sort complete!', 'done');
};
