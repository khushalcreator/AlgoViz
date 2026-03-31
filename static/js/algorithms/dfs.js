window.visualizeDFS = async (graphData, renderer, controller, stats) => {
  const { nodes, edges } = graphData;
  if (!nodes || nodes.length === 0) return;
  
  Utils.log('Starting Depth-First Search...', 'comp');
  Utils.logSep();

  // Create adjacency list
  const adj = {};
  nodes.forEach(n => adj[n.id] = []);
  edges.forEach(e => {
    adj[e.u].push(e.v);
    adj[e.v].push(e.u); // Undirected graph
  });

  const visited = new Set();
  const startNode = nodes[0].id; // Arbitrary start
  
  const nodeColors = {};
  const edgeColors = {};

  const explore = async (current, incomingEdgeKey) => {
    if (!controller.playing) return false;
    
    // Mark visiting (blue)
    visited.add(current);
    nodeColors[current] = 'rgba(52, 152, 219, 0.8)';
    if (incomingEdgeKey) edgeColors[incomingEdgeKey] = 'rgba(52, 152, 219, 0.8)';
    renderer.drawGraph(nodes, edges, nodeColors, edgeColors);
    
    Utils.log(`Visiting Node ${current}`, 'done');
    highlightLine(2); // visited.add(start)
    stats.addStep();
    await Utils.sleep(controller.getDelay());

    for (const neighbor of adj[current]) {
      if (!controller.playing) return false;
      
      const edgeKey = `${current}-${neighbor}`;
      
      highlightLine(4); // if (!visited.has(neighbor))
      stats.addComp();

      if (!visited.has(neighbor)) {
        edgeColors[edgeKey] = 'rgba(241, 196, 15, 0.8)'; // Yellow exploring
        renderer.drawGraph(nodes, edges, nodeColors, edgeColors);
        await Utils.sleep(controller.getDelay() / 1.5);
        
        // Recurse deeper
        const cont = await explore(neighbor, edgeKey);
        if (!cont) return false; // aborted
      }
    }
    
    // Fully explored (green)
    nodeColors[current] = 'rgba(46, 204, 113, 0.8)';
    renderer.drawGraph(nodes, edges, nodeColors, edgeColors);
    Utils.log(`Finished Node ${current}`, 'swap');
    await Utils.sleep(controller.getDelay() / 2);
    
    return true;
  };

  await explore(startNode, null);

  Utils.logSep();
  Utils.log('✓ DFS Complete! All accessible nodes visited.', 'done');
};
