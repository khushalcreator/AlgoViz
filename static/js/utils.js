// ═════════════════════════════════════
//  utils.js — Shared helpers & colors
// ═════════════════════════════════════
const Utils = {
  sleep: (ms) => new Promise(resolve => setTimeout(resolve, ms)),

  randomArray: (size, min = 10, max = 100) =>
    Array.from({ length: size }, () => Math.floor(Math.random() * (max - min + 1) + min)),

  colors: {
    unsorted: '#4a90d9',
    compare:  '#f1c40f',
    swap:     '#e74c3c',
    sorted:   '#2ecc71',
    pivot:    '#9b59b6',
    current:  '#4fc3f7',
  },

  // Append a line to the progress log
  log: (msg, type = '') => {
    const log = document.getElementById('progress-log');
    if (!log) return;
    // Remove placeholder on first log
    const ph = log.querySelector('.log-placeholder');
    if (ph) ph.remove();

    const line = document.createElement('span');
    line.className = `log-line${type ? ' log-' + type : ''}`;
    line.textContent = msg;
    log.appendChild(line);
    log.scrollTop = log.scrollHeight;
  },

  logSep: () => {
    const log = document.getElementById('progress-log');
    if (!log) return;
    const sep = document.createElement('span');
    sep.className = 'log-sep';
    log.appendChild(sep);
    log.scrollTop = log.scrollHeight;
  },

  clearLog: () => {
    const log = document.getElementById('progress-log');
    if (log) log.innerHTML = '';
  }
};

window.Utils = Utils;
