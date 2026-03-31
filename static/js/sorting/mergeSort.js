
// Simple iterative or recursive waitable merge sort
window.visualizeMergeSort = async (arr, renderer, controller, stats) => {
    let colors = new Array(arr.length).fill(Utils.colors.unsorted);

    const merge = async (l, m, r) => {
        let n1 = m - l + 1;
        let n2 = r - m;
        let L = new Array(n1);
        let R = new Array(n2);

        for (let i = 0; i < n1; i++) L[i] = arr[l + i];
        for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

        let i = 0, j = 0, k = l;
        while (i < n1 && j < n2) {
            if(!controller.playing) return;
            stats.addComp();
            colors[l+i] = Utils.colors.warning;
            colors[m+1+j] = Utils.colors.warning;
            renderer.drawBars(arr, colors);
            await Utils.sleep(controller.getDelay());

            if (L[i] <= R[j]) {
                arr[k] = L[i];
                i++;
            } else {
                arr[k] = R[j];
                j++;
            }
            stats.addSwap();
            colors[k] = Utils.colors.success;
            renderer.drawBars(arr, colors);
            k++;
        }

        while (i < n1) {
            if(!controller.playing) return;
            arr[k] = L[i];
            i++; k++;
            stats.addSwap();
            renderer.drawBars(arr, colors);
            await Utils.sleep(controller.getDelay()/2);
        }

        while (j < n2) {
            if(!controller.playing) return;
            arr[k] = R[j];
            j++; k++;
            stats.addSwap();
            renderer.drawBars(arr, colors);
            await Utils.sleep(controller.getDelay()/2);
        }
    };

    const mergeSort = async (l, r) => {
        if (l >= r) return;
        let m = l + parseInt((r - l) / 2);
        await mergeSort(l, m);
        if(!controller.playing) return;
        await mergeSort(m + 1, r);
        if(!controller.playing) return;
        await merge(l, m, r);
    };

    await mergeSort(0, arr.length - 1);
    // Mark full green
    if(controller.playing) {
        colors.fill(Utils.colors.success);
        renderer.drawBars(arr, colors);
    }
};
