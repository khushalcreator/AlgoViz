// ═════════════════════════════════════
//  codeData.js — Code panel content
// ═════════════════════════════════════

const AlgoData = {
  bubble: {
    name: 'Bubble Sort',
    category: 'Sorting',
    complexity: { best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)' },
    readme: `<h2>Bubble Sort</h2>
<p>Repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. This process repeats until no swaps are needed.</p>`,
    code: {
      javascript: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // compare adjacent elements
      if (arr[j] > arr[j + 1]) {
        // swap them
        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
      }
    }
  }
  return arr;
}`,
      python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - i - 1):
            # compare adjacent elements
            if arr[j] > arr[j + 1]:
                # swap them
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr`,
      java: `public static void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            // compare adjacent elements
            if (arr[j] > arr[j + 1]) {
                // swap them
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}`,
      c: `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            // compare adjacent elements
            if (arr[j] > arr[j + 1]) {
                // swap them
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}`,
      cpp: `void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            // compare adjacent elements
            if (arr[j] > arr[j + 1]) {
                // swap them
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}`
    }
  },
  selection: {
    name: 'Selection Sort',
    category: 'Sorting',
    complexity: { best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)' },
    readme: `<h2>Selection Sort</h2><p>Divides array into sorted and unsorted regions. Repeatedly selects the minimum element from the unsorted region.</p>`,
    code: {
      javascript: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[min]) {
        min = j;
      }
    }
    [arr[i], arr[min]] = [arr[min], arr[i]];
  }
  return arr;
}`,
      python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
      java: `public static void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        int temp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = temp;
    }
}`,
      c: `void selectionSort(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        int min_idx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }
        int temp = arr[i];
        arr[i] = arr[min_idx];
        arr[min_idx] = temp;
    }
}`,
      cpp: `void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        int min_idx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }
        swap(arr[i], arr[min_idx]);
    }
}`
    }
  },
  insertion: {
    name: 'Insertion Sort',
    category: 'Sorting',
    complexity: { best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)' },
    readme: `<h2>Insertion Sort</h2><p>Builds the sorted array one element at a time by inserting each new element into its correct position.</p>`,
    code: {
      javascript: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
      python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
      java: `public static void insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
      c: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
      cpp: `void insertionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`
    }
  },
  merge: {
    name: 'Merge Sort',
    category: 'Sorting',
    complexity: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)' },
    readme: `<h2>Merge Sort</h2><p>Divide-and-conquer algorithm that splits the array in half, recursively sorts both halves, then merges them back in order.</p>`,
    code: {
      javascript: `function mergeSort(arr, l, r) {
  if (l >= r) return;
  const m = Math.floor((l + r) / 2);
  mergeSort(arr, l, m);
  mergeSort(arr, m + 1, r);
  merge(arr, l, m, r);
}

function merge(arr, l, m, r) {
  const L = arr.slice(l, m + 1);
  const R = arr.slice(m + 1, r + 1);
  let i = 0, j = 0, k = l;
  while (i < L.length && j < R.length) {
    if (L[i] <= R[j]) arr[k++] = L[i++];
    else arr[k++] = R[j++];
  }
  while (i < L.length) arr[k++] = L[i++];
  while (j < R.length) arr[k++] = R[j++];
}`,
      python: `def merge_sort(arr):
    if len(arr) > 1:
        mid = len(arr) // 2
        L = arr[:mid]
        R = arr[mid:]

        merge_sort(L)
        merge_sort(R)

        i = j = k = 0
        while i < len(L) and j < len(R):
            if L[i] < R[j]:
                arr[k] = L[i]
                i += 1
            else:
                arr[k] = R[j]
                j += 1
            k += 1

        while i < len(L):
            arr[k] = L[i]
            i += 1; k += 1

        while j < len(R):
            arr[k] = R[j]
            j += 1; k += 1`,
      java: `public static void mergeSort(int[] arr, int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}`,
      c: `void mergeSort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}`,
      cpp: `void mergeSort(vector<int>& arr, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    merge(arr, l, m, r);
}`
    }
  },
  quick: {
    name: 'Quick Sort',
    category: 'Sorting',
    complexity: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)' },
    readme: `<h2>Quick Sort</h2><p>Selects a pivot element and partitions the array into elements less than and greater than the pivot, then recursively sorts.</p>`,
    code: {
      javascript: `function quickSort(arr, low, high) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i+1], arr[high]] = [arr[high], arr[i+1]];
  return i + 1;
}`,
      python: `def quick_sort(arr, low, high):
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i = i + 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1`,
      java: `public static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
      c: `void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
      cpp: `void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`
    }
  },
  heap: {
    name: 'Heap Sort',
    category: 'Sorting',
    complexity: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)' },
    readme: `<h2>Heap Sort</h2><p>Converts the array into a max-heap, then repeatedly extracts the maximum element to build a sorted array.</p>`,
    code: {
      javascript: `function heapSort(arr) {
  const n = arr.length;
  for (let i = Math.floor(n/2)-1; i >= 0; i--)
    heapify(arr, n, i);
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }
}

function heapify(arr, n, i) {
  let largest = i;
  const l = 2*i+1, r = 2*i+2;
  if (l < n && arr[l] > arr[largest]) largest = l;
  if (r < n && arr[r] > arr[largest]) largest = r;
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}`,
      python: `def heapify(arr, n, i):
    largest = i
    l = 2 * i + 1
    r = 2 * i + 2
    if l < n and arr[l] > arr[largest]: largest = l
    if r < n and arr[r] > arr[largest]: largest = r
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)

def heap_sort(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    for i in range(n - 1, 0, -1):
        arr[i], arr[0] = arr[0], arr[i]
        heapify(arr, i, 0)`,
      java: `public static void heapSort(int[] arr) {
    int n = arr.length;
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        int temp = arr[0]; arr[0] = arr[i]; arr[i] = temp;
        heapify(arr, i, 0);
    }
}`,
      c: `void heapSort(int arr[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        int temp = arr[0]; arr[0] = arr[i]; arr[i] = temp;
        heapify(arr, i, 0);
    }
}`,
      cpp: `void heapSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        swap(arr[0], arr[i]);
        heapify(arr, i, 0);
    }
}`
    }
  },
  bfs: {
    name: 'BFS', category: 'Graph Algorithms',
    complexity: { best: 'O(V+E)', avg: 'O(V+E)', worst: 'O(V+E)' },
    readme: `<h2>Breadth-First Search</h2><p>Traverses the graph layer by layer using a Queue.</p>`,
    code: {
      javascript: `// BFS using a queue
function bfs(graph, start) {
  const visited = new Set();
  const queue = [start];
  visited.add(start);
  while (queue.length > 0) {
    const node = queue.shift();
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
}`,
      python: `def bfs(graph, start):
    visited = set()
    queue = [start]
    visited.add(start)
    while queue:
        node = queue.pop(0)
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)`,
      java: `public void bfs(Map<Integer, List<Integer>> graph, int start) {
    Set<Integer> visited = new HashSet<>();
    Queue<Integer> queue = new LinkedList<>();
    queue.add(start);
    visited.add(start);
    while (!queue.isEmpty()) {
        int node = queue.poll();
        for (int neighbor : graph.getOrDefault(node, Collections.emptyList())) {
            if (!visited.contains(neighbor)) {
                visited.add(neighbor);
                queue.add(neighbor);
            }
        }
    }
}`,
      c: `void bfs(int adj[V][V], int start) {
    bool visited[V] = {false};
    int queue[V];
    int front = 0, rear = 0;
    visited[start] = true;
    queue[rear++] = start;
    while(front < rear) {
        int node = queue[front++];
        for(int i=0; i<V; i++) {
            if(adj[node][i] && !visited[i]) {
                visited[i] = true;
                queue[rear++] = i;
            }
        }
    }
}`,
      cpp: `void bfs(vector<vector<int>>& graph, int start) {
    vector<bool> visited(graph.size(), false);
    queue<int> q;
    q.push(start);
    visited[start] = true;
    while (!q.empty()) {
        int node = q.front(); q.pop();
        for (int neighbor : graph[node]) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                q.push(neighbor);
            }
        }
    }
}`
    }
  },
  dfs: {
    name: 'DFS', category: 'Graph Algorithms',
    complexity: { best: 'O(V+E)', avg: 'O(V+E)', worst: 'O(V+E)' },
    readme: `<h2>Depth-First Search</h2><p>Traverses the graph by exploring as far as possible along each branch before backtracking.</p>`,
    code: {
      javascript: `function dfs(graph, start, visited = new Set()) {
  visited.add(start);
  for (const neighbor of graph[start]) {
    if (!visited.has(neighbor)) {
      dfs(graph, neighbor, visited);
    }
  }
}`,
      python: `def dfs(graph, start, visited=None):
    if visited is None:
        visited = set()
    visited.add(start)
    for neighbor in graph[start]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)`,
      java: `public void dfs(Map<Integer, List<Integer>> graph, int node, Set<Integer> visited) {
    visited.add(node);
    for (int neighbor : graph.getOrDefault(node, Collections.emptyList())) {
        if (!visited.contains(neighbor)) {
            dfs(graph, neighbor, visited);
        }
    }
}`,
      c: `void dfs(int adj[V][V], int node, bool visited[V]) {
    visited[node] = true;
    for(int i=0; i<V; i++) {
        if(adj[node][i] && !visited[i]) {
            dfs(adj, i, visited);
        }
    }
}`,
      cpp: `void dfs(vector<vector<int>>& graph, int node, vector<bool>& visited) {
    visited[node] = true;
    for (int neighbor : graph[node]) {
        if (!visited[neighbor]) {
            dfs(graph, neighbor, visited);
        }
    }
}`
    }
  },
  nqueens: {
    name: 'N-Queens', category: 'Backtracking',
    complexity: { best: 'O(N!)', avg: 'O(N!)', worst: 'O(N!)' },
    readme: `<h2>N-Queens Problem</h2><p>Places N queens on an NxN chessboard such that no two queens attack each other.</p>`,
    code: {
      javascript: `function solveNQueens(n) {
  const board = Array(n).fill(-1);
  const solutions = [];
  solve(0);
  return solutions;

  function solve(row) {
    if (row === n) return solutions.push([...board]);
    for (let col = 0; col < n; col++) {
      if (isValid(row, col)) {
        board[row] = col;
        solve(row + 1);
        board[row] = -1; // backtrack
      }
    }
  }
  
  function isValid(r, c) {
    for (let i = 0; i < r; i++) {
      if (board[i] === c || Math.abs(board[i] - c) === Math.abs(i - r)) {
        return false;
      }
    }
    return true;
  }
}`,
      python: `def solve_n_queens(n):
    board = [-1] * n
    solutions = []

    def is_valid(r, c):
        for i in range(r):
            if board[i] == c or abs(board[i] - c) == abs(i - r):
                return False
        return True

    def solve(row):
        if row == n:
            solutions.append(board[:])
            return
        for col in range(n):
            if is_valid(row, col):
                board[row] = col
                solve(row + 1)
                board[row] = -1 # backtrack
                
    solve(0)
    return solutions`,
      java: `public List<List<Integer>> solveNQueens(int n) {
    List<List<Integer>> solutions = new ArrayList<>();
    int[] board = new int[n];
    solve(0, n, board, solutions);
    return solutions;
}

private void solve(int row, int n, int[] board, List<List<Integer>> solutions) {
    if (row == n) {
        List<Integer> list = new ArrayList<>();
        for (int i : board) list.add(i);
        solutions.add(list);
        return;
    }
    for (int col = 0; col < n; col++) {
        if (isValid(board, row, col)) {
            board[row] = col;
            solve(row + 1, n, board, solutions);
        }
    }
}`,
      c: `bool isValid(int board[], int row, int col) {
    for (int i = 0; i < row; i++) {
        if (board[i] == col || abs(board[i] - col) == abs(i - row))
            return false;
    }
    return true;
}

void solve(int row, int n, int board[]) {
    if (row == n) {
        // Solved
        return;
    }
    for (int col = 0; col < n; col++) {
        if (isValid(board, row, col)) {
            board[row] = col;
            solve(row + 1, n, board);
        }
    }
}`,
      cpp: `bool isValid(vector<int>& board, int row, int col) {
    for (int i = 0; i < row; i++) {
        if (board[i] == col || abs(board[i] - col) == abs(i - row))
            return false;
    }
    return true;
}

void solve(int row, int n, vector<int>& board, vector<vector<int>>& solutions) {
    if (row == n) {
        solutions.push_back(board);
        return;
    }
    for (int col = 0; col < n; col++) {
        if (isValid(board, row, col)) {
            board[row] = col;
            solve(row + 1, n, board, solutions);
        }
    }
}`
    }
  },
  sudoku: {
    name: 'Sudoku Solver', category: 'Backtracking',
    complexity: { best: 'O(9^m)', avg: 'O(9^m)', worst: 'O(9^m)' },
    readme: `<h2>Sudoku Solver</h2><p>Fills a 9x9 grid with digits so that each column, row, and 3x3 subgrid contains all digits from 1 to 9. Solved via Backtracking search evaluating empty cells.</p>`,
    code: {
      javascript: `function solveSudoku(board) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, r, c, num)) {
            board[r][c] = num;
            if (solveSudoku(board)) return true;
            board[r][c] = 0; // backtrack
          }
        }
        return false;
      }
    }
  }
  return true;
}

function isValid(board, r, c, num) {
  for (let i = 0; i < 9; i++) {
    const boxR = 3 * Math.floor(r / 3) + Math.floor(i / 3);
    const boxC = 3 * Math.floor(c / 3) + (i % 3);
    if (board[r][i] === num || board[i][c] === num || board[boxR][boxC] === num)
      return false;
  }
  return true;
}`,
      python: `def solve_sudoku(board):
    for r in range(9):
        for c in range(9):
            if board[r][c] == 0:
                for num in range(1, 10):
                    if is_valid(board, r, c, num):
                        board[r][c] = num
                        if solve_sudoku(board):
                            return True
                        board[r][c] = 0 # backtrack
                return False
    return True

def is_valid(board, r, c, num):
    for i in range(9):
        box_r = 3 * (r // 3) + (i // 3)
        box_c = 3 * (c // 3) + (i % 3)
        if board[r][i] == num or board[i][c] == num or board[box_r][box_c] == num:
            return False
    return True`,
      java: `public boolean solveSudoku(int[][] board) {
    for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
            if (board[r][c] == 0) {
                for (int num = 1; num <= 9; num++) {
                    if (isValid(board, r, c, num)) {
                        board[r][c] = num;
                        if (solveSudoku(board)) return true;
                        board[r][c] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

private boolean isValid(int[][] board, int r, int c, int num) {
    for (int i = 0; i < 9; i++) {
        int boxR = 3 * (r / 3) + (i / 3);
        int boxC = 3 * (c / 3) + (i % 3);
        if (board[r][i] == num || board[i][c] == num || board[boxR][boxC] == num)
            return false;
    }
    return true;
}`,
      c: `bool isValid(int board[9][9], int r, int c, int num) {
    for (int i = 0; i < 9; i++) {
        int boxR = 3 * (r / 3) + (i / 3);
        int boxC = 3 * (c / 3) + (i % 3);
        if (board[r][i] == num || board[i][c] == num || board[boxR][boxC] == num)
            return false;
    }
    return true;
}

bool solveSudoku(int board[9][9]) {
    for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
            if (board[r][c] == 0) {
                for (int num = 1; num <= 9; num++) {
                    if (isValid(board, r, c, num)) {
                        board[r][c] = num;
                        if (solveSudoku(board)) return true;
                        board[r][c] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}`,
      cpp: `bool isValid(vector<vector<int>>& board, int r, int c, int num) {
    for (int i = 0; i < 9; i++) {
        int boxR = 3 * (r / 3) + (i / 3);
        int boxC = 3 * (c / 3) + (i % 3);
        if (board[r][i] == num || board[i][c] == num || board[boxR][boxC] == num)
            return false;
    }
    return true;
}

bool solveSudoku(vector<vector<int>>& board) {
    for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
            if (board[r][c] == 0) {
                for (int num = 1; num <= 9; num++) {
                    if (isValid(board, r, c, num)) {
                        board[r][c] = num;
                        if (solveSudoku(board)) return true;
                        board[r][c] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}`
    }
  }
};

window.AlgoData = AlgoData;

let codeEditorInstance = null;
let currentLanguage = 'javascript';
let currentAlgoKey  = 'bubble';

// Map select values to CodeMirror modes
const cmModes = {
  javascript: 'javascript',
  python: 'python',
  java: 'text/x-java',
  c: 'text/x-csrc',
  cpp: 'text/x-c++src'
};

// Expose render function for main.js and controls.js
window.renderCode = (algoKey, lang = currentLanguage) => {
  currentAlgoKey = algoKey;
  currentLanguage = lang;
  
  const data = AlgoData[algoKey];
  if (!data) return;

  // Breadcrumb
  const bcCat  = document.getElementById('breadcrumb-category');
  const bcAlgo = document.getElementById('breadcrumb-algo');
  if (bcCat)  bcCat.textContent  = data.category;
  if (bcAlgo) bcAlgo.textContent = data.name;

  // Title
  const vizTitle = document.getElementById('viz-title-1');
  if (vizTitle) vizTitle.textContent = data.name;

  // Complexity Setup
  if (data.complexity) {
    Stats.setComplexity(data.complexity.best, data.complexity.avg, data.complexity.worst);
    
    // Prominent complexity display right above code block
    const pb = document.getElementById('pc-best');
    const pa = document.getElementById('pc-avg');
    const pw = document.getElementById('pc-worst');
    if (pb) pb.textContent = data.complexity.best;
    if (pa) pa.textContent = data.complexity.avg;
    if (pw) pw.textContent = data.complexity.worst;
  }

  // README
  const readmeEl = document.getElementById('readme-content');
  if (readmeEl && data.readme) readmeEl.innerHTML = data.readme;

  // Render or Update CodeMirror Editor
  initCodeMirror();
  let snippet = data.code[lang] || "// Not implemented yet";
  if (codeEditorInstance) {
    codeEditorInstance.setValue(snippet);
    codeEditorInstance.setOption("mode", cmModes[lang] || "javascript");
  }
};

function initCodeMirror() {
  if (codeEditorInstance) return;
  const textArea = document.getElementById('code-editor');
  if (!textArea || typeof CodeMirror === 'undefined') return;

  codeEditorInstance = CodeMirror.fromTextArea(textArea, {
    mode: "javascript",
    theme: "dracula",
    lineNumbers: true,
    indentUnit: 4,
    matchBrackets: true
  });
}

// Fallback highlighter logic inside JS executor (if needed)
window.highlightLine = (lineIdx) => {
  if (codeEditorInstance) {
    // Basic highlight (not physically clearing marks natively without heavy logic)
    // Placeholder function for CodeMirror Line highlighter
  }
};
