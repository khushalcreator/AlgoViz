
window.visualizeQuickSort = async (arr, renderer, controller, stats) => {
    let colors = new Array(arr.length).fill(Utils.colors.unsorted);

    const partition = async (low, high) => {
        let pivot = arr[high];
        let i = low - 1;
        colors[high] = Utils.colors.danger; // pivot color

        for(let j = low; j < high; j++) {
            if(!controller.playing) return;
            stats.addComp();
            
            colors[j] = Utils.colors.warning;
            renderer.drawBars(arr, colors);
            await Utils.sleep(controller.getDelay());

            if(arr[j] < pivot) {
                i++;
                stats.addSwap();
                [arr[i], arr[j]] = [arr[j], arr[i]];
                
                colors[i] = Utils.colors.warning;
                renderer.drawBars(arr, colors);
                await Utils.sleep(controller.getDelay());
                colors[i] = Utils.colors.unsorted;
            }
            colors[j] = Utils.colors.unsorted;
        }
        
        stats.addSwap();
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        colors[high] = Utils.colors.unsorted;
        colors[i + 1] = Utils.colors.success; // sorted pivot position
        
        renderer.drawBars(arr, colors);
        await Utils.sleep(controller.getDelay());
        
        return i + 1;
    };

    const quickSort = async (low, high) => {
        if(low < high) {
            let pi = await partition(low, high);
            if(!controller.playing) return;
            await quickSort(low, pi - 1);
            if(!controller.playing) return;
            await quickSort(pi + 1, high);
        } else if(low === high) {
            colors[low] = Utils.colors.success;
        }
    };

    await quickSort(0, arr.length - 1);
    if(controller.playing) {
        colors.fill(Utils.colors.success);
        renderer.drawBars(arr, colors);
    }
};
