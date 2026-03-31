window.visualizeBFS = async (graphData, renderer, controller, stats) => {
  const { nodes, edges } = graphData;
  if (!nodes || nodes.length === 0) return;
  
  Utils.log('Starting Breadth-First Search...', 'comp');
  Utils.logSep();

  // Create adjacency list
  const adj = {};
  nodes.forEach(n => adj[n.id] = []);
  edges.forEach(e => {
    adj[e.u].push(e.v);
    adj[e.v].push(e.u); // Undirected graph
  });

  const visited = new Set();
  const queue = [];
  const startNode = nodes[0].id; // Arbitrary start
  
  const nodeColors = {};
  const edgeColors = {};

  visited.add(startNode);
  queue.push(startNode);
  nodeColors[startNode] = 'rgba(52, 152, 219, 0.8)'; // Frontier blue
  
  while (queue.length > 0) {
    if (!controller.playing) return;
    stats.addStep();

    const current = queue.shift();
    highlightLine(6); // node = queue.shift()
    nodeColors[current] = 'rgba(46, 204, 113, 0.8)'; // Visited green
    renderer.drawGraph(nodes, edges, nodeColors, edgeColors);
    
    Utils.log(`Visited Node ${current}`, 'done');
    await Utils.sleep(controller.getDelay());

    for (const neighbor of adj[current]) {
      if (!controller.playing) return;
      
      const edgeKey = `${current}-${neighbor}`;
      const revKey  = `${neighbor}-${current}`;
      edgeColors[edgeKey] = 'rgba(241, 196, 15, 0.8)'; // Yellow scanning edge
      renderer.drawGraph(nodes, edges, nodeColors, edgeColors);
      
      highlightLine(8); // if(!visited.has(neighbor))
      stats.addComp();
      await Utils.sleep(controller.getDelay() / 1.5);

      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
        
        nodeColors[neighbor] = 'rgba(52, 152, 219, 0.8)'; // Frontier blue
        edgeColors[edgeKey]  = 'rgba(52, 152, 219, 0.8)'; // Blue traveled edge
        renderer.drawGraph(nodes, edges, nodeColors, edgeColors);
        
        Utils.log(`Queued Neighbor ${neighbor}`, 'swap');
        await Utils.sleep(controller.getDelay());
      } else {
        // Was already visited
        edgeColors[edgeKey] = 'rgba(255, 255, 255, 0.2)'; // Reset unused edge
      }
    }
  }

  Utils.logSep();
  Utils.log('✓ BFS Complete! All connected nodes visited.', 'done');
};
