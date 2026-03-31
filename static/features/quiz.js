const QuizEngine = {
  questions: {
    bubble:    { q: 'After one full pass of Bubble Sort, what is guaranteed?', opts: ['Entire array is sorted', 'Largest element is at the end', 'Smallest element is at start', 'No guarantee'], ans: 1 },
    selection: { q: 'What does Selection Sort find in each pass?', opts: ['The largest element', 'The smallest unsorted element', 'The median element', 'A random pivot'], ans: 1 },
    insertion: { q: 'Insertion Sort inserts each element into:', opts: ['The end of the array', 'A new sorted array', 'Its correct position in the sorted part', 'The middle of the array'], ans: 2 },
    merge:     { q: 'What is the space complexity of Merge Sort?', opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], ans: 2 },
    quick:     { q: "The 'pivot' in Quick Sort is used to:", opts: ['Sort the array directly', 'Partition into smaller and larger halves', 'Find the median', 'Mark sorted elements'], ans: 1 },
    heap:      { q: 'Heap Sort first builds a:', opts: ['Min-heap', 'Max-heap', 'BST', 'Balanced tree'], ans: 1 },
    bfs:       { q: 'BFS uses which data structure internally?', opts: ['Stack', 'Priority Queue', 'Queue', 'Deque'], ans: 2 },
    dfs:       { q: 'DFS uses which data structure internally?', opts: ['Queue', 'Stack (or recursion)', 'Heap', 'Array'], ans: 1 },
    nqueens:   { q: 'N-Queens uses which algorithmic technique?', opts: ['Greedy', 'Dynamic Programming', 'Backtracking', 'Divide and Conquer'], ans: 2 },
    knapsack:  { q: 'What does the DP table in 0/1 Knapsack store?', opts: ['Max weight', 'Max value for given capacity & items', 'Item count', 'Remaining weight'], ans: 1 },
  },

  show(algoKey) {
    const modal   = document.getElementById('quiz-modal');
    const qEl     = document.getElementById('quiz-question');
    const optsEl  = document.getElementById('quiz-options');
    const feedback = document.getElementById('quiz-feedback');
    const data    = this.questions[algoKey];
    if (!data || !modal) return;

    qEl.textContent     = data.q;
    optsEl.innerHTML    = '';
    feedback.textContent = '';

    data.opts.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className   = 'quiz-opt-btn';
      btn.textContent = opt;
      btn.onclick = () => {
        // Disable all
        optsEl.querySelectorAll('.quiz-opt-btn').forEach(b => b.onclick = null);
        if (idx === data.ans) {
          btn.classList.add('correct');
          feedback.textContent = '✓ Correct! Well done.';
          feedback.style.color = 'var(--accent-green)';
        } else {
          btn.classList.add('wrong');
          optsEl.querySelectorAll('.quiz-opt-btn')[data.ans].classList.add('correct');
          feedback.textContent = `✗ Incorrect. The answer is: "${data.opts[data.ans]}"`;
          feedback.style.color = 'var(--accent-red)';
        }
      };
      optsEl.appendChild(btn);
    });

    modal.classList.remove('hidden');
  }
};

window.QuizEngine = QuizEngine;
