
window.visualizeInsertionSort = async (arr, renderer, controller, stats) => {
    let colors = new Array(arr.length).fill(Utils.colors.unsorted);
    colors[0] = Utils.colors.success; // First element is "sorted"
    
    for(let i=1; i<arr.length; i++){
        let key = arr[i];
        let j = i - 1;
        
        colors[i] = Utils.colors.warning;
        renderer.drawBars(arr, colors);
        await Utils.sleep(controller.getDelay());
        
        while(j >= 0 && arr[j] > key){
            if(!controller.playing) return;
            stats.addComp();
            stats.addSwap(); // shift technically
            
            arr[j + 1] = arr[j];
            colors[j] = Utils.colors.danger;
            colors[j+1] = Utils.colors.danger;
            renderer.drawBars(arr, colors);
            await Utils.sleep(controller.getDelay());
            
            colors[j+1] = Utils.colors.success; 
            j = j - 1;
        }
        arr[j + 1] = key;
        colors[j + 1] = Utils.colors.success;
        
        // Ensure all processed elements stay green
        for(let k=0; k<=i; k++) colors[k] = Utils.colors.success;
        renderer.drawBars(arr, colors);
    }
};
