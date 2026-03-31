
window.visualizeHeapSort = async (arr, renderer, controller, stats) => {
    let colors = new Array(arr.length).fill(Utils.colors.unsorted);

    const heapify = async (n, i) => {
        let largest = i;
        let l = 2 * i + 1;
        let r = 2 * i + 2;

        if (l < n) {
            stats.addComp();
            if (arr[l] > arr[largest]) largest = l;
        }

        if (r < n) {
            stats.addComp();
            if (arr[r] > arr[largest]) largest = r;
        }

        if (largest !== i) {
            colors[i] = Utils.colors.danger;
            colors[largest] = Utils.colors.danger;
            renderer.drawBars(arr, colors);
            await Utils.sleep(controller.getDelay());
            
            stats.addSwap();
            [arr[i], arr[largest]] = [arr[largest], arr[i]];
            
            colors[i] = Utils.colors.unsorted;
            colors[largest] = Utils.colors.unsorted;
            
            await heapify(n, largest);
        }
    };

    const n = arr.length;

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        if(!controller.playing) return;
        await heapify(n, i);
    }

    for (let i = n - 1; i > 0; i--) {
        if(!controller.playing) return;
        
        stats.addSwap();
        [arr[0], arr[i]] = [arr[i], arr[0]];
        colors[i] = Utils.colors.success;
        
        renderer.drawBars(arr, colors);
        await Utils.sleep(controller.getDelay());
        
        await heapify(i, 0);
    }
    
    if(controller.playing) {
        colors.fill(Utils.colors.success);
        renderer.drawBars(arr, colors);
    }
};
