# 🧠 AlgoViz — Interactive Algorithm Visualizer

![Python](https://img.shields.io/badge/Python-3.10+-blue?style=flat&logo=python)
![Flask](https://img.shields.io/badge/Flask-3.0.0-black?style=flat&logo=flask)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=flat&logo=javascript)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

AlgoViz is a sleek, interactive web application for visualizing classic computer science algorithms. It features real-time animations, a built-in multi-language pseudocode IDE, algorithm quizzes, and leaderboard tracking — all designed to make learning algorithms intuitive and engaging.

---

## ✨ Features

### 📊 Sorting Algorithms
Step-by-step animated bar chart visualizations with color-coded comparisons and swaps.

| Algorithm | Time Complexity | Space |
|---|---|---|
| Bubble Sort | O(n²) | O(1) |
| Selection Sort | O(n²) | O(1) |
| Insertion Sort | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n) |
| Quick Sort | O(n log n) avg | O(log n) |
| Heap Sort | O(n log n) | O(1) |

### 🔗 Graph Traversal
Interactive 2D canvas graph visualization with draggable nodes.

- **BFS** (Breadth-First Search) — Queue-based level-by-level traversal
- **DFS** (Depth-First Search) — Recursive/stack-based deep traversal

### ♟️ Backtracking Solvers
Grid-based animated solvers that show every decision and backtrack step.

- **N-Queens** — Place N queens on an N×N board with no conflicts
- **Sudoku Solver** — Solve any valid 9×9 Sudoku puzzle step by step

### 🖥️ Multi-Language Pseudocode IDE
Live pseudocode panel for every algorithm with syntax highlighting — Python, JavaScript, C++, and Java.

### 🧩 Other Features
- **Algorithm Quiz** — Test your knowledge with timed quizzes
- **Export** — Export visualizations and results
- **Leaderboard** — Score tracking via Flask REST API
- **Speed & Array Size Controls** — Customize animation speed and input size
- **Comparison Mode** — Side-by-side algorithm comparison

---

## 🗂️ Project Structure

```
AlgoViz/
├── app.py                    # Flask backend & leaderboard API
├── requirements.txt          # Python dependencies
├── templates/
│   └── index.html            # Main HTML shell
└── static/
    ├── css/
    │   ├── global.css        # Design tokens & base styles
    │   ├── layout.css        # Sidebar, panels, responsive layout
    │   ├── controls.css      # Buttons, sliders, controls UI
    │   ├── modals.css        # Modal dialog styles
    │   └── visualizer.css    # Canvas / visualizer-specific styles
    ├── js/
    │   ├── main.js           # App entry point & navigation
    │   ├── controls.js       # Speed, size, play/pause controls
    │   ├── pseudocode.js     # Multi-language pseudocode engine
    │   ├── stats.js          # Live stats panel (comparisons, swaps)
    │   ├── utils.js          # Shared utilities & helpers
    │   ├── sorting/
    │   │   ├── renderer.js   # Sorting bar chart renderer
    │   │   ├── bubbleSort.js
    │   │   ├── selectionSort.js
    │   │   ├── insertionSort.js
    │   │   ├── mergeSort.js
    │   │   ├── quickSort.js
    │   │   └── heapSort.js
    │   ├── algorithms/
    │   │   ├── bfs.js        # BFS graph traversal
    │   │   ├── dfs.js        # DFS graph traversal
    │   │   ├── nqueens.js    # N-Queens backtracking solver
    │   │   └── sudoku.js     # Sudoku backtracking solver
    │   ├── renderers/
    │   │   └── graphRenderer.js  # 2D canvas graph renderer
    │   ├── graph/            # Graph data/state management
    │   └── classic/          # Classic algorithm helpers
    └── features/
        ├── quiz.js           # Algorithm quiz engine
        ├── export.js         # Export functionality
        ├── comparison.js     # Side-by-side comparison mode
        └── leaderboard.js    # Leaderboard integration
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- pip

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/khushalcreator/AlgoViz.git
cd AlgoViz

# 2. (Optional) Create a virtual environment
python -m venv venv
venv\Scripts\activate      # Windows
# source venv/bin/activate # macOS/Linux

# 3. Install dependencies
pip install -r requirements.txt

# 4. Run the app
python app.py
```

Open your browser and navigate to: **http://localhost:5000**

---

## 🔌 API Endpoints

The Flask backend exposes a simple leaderboard REST API:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/scores/<algorithm>` | Get top 10 scores for an algorithm |
| `POST` | `/api/score` | Submit a new score |

**POST body example:**
```json
{
  "algorithm": "bubbleSort",
  "name": "Khushal",
  "score": 95
}
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Python · Flask 3.0 · Jinja2 |
| Frontend | Vanilla HTML · CSS · JavaScript (ES6+) |
| Rendering | HTML5 Canvas API |
| Styling | Custom CSS with CSS Variables |

---

## 📸 Screenshots

> Coming soon — add screenshots of the sorting visualizer, graph traversal, and N-Queens solver here.

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
Made with ❤️ by <a href="https://github.com/khushalcreator">Khushal</a>
</div>
