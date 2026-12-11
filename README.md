<div align="center">

# 🔀 Sorting Algorithm Visualizer

### *Watch sorting algorithms think — every comparison, swap and pivot, live.*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-4f46e5?style=for-the-badge&logo=github)](https://numman07.github.io/sorting-algorithm-visualizer/)
[![Algorithms](https://img.shields.io/badge/Algorithms-6-10b981?style=for-the-badge)](#-algorithm-comparison)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#-tech-stack)
[![No Build Step](https://img.shields.io/badge/Build-None%20needed-0e9f6e?style=for-the-badge)](#-how-to-run)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

**Bubble · Selection · Insertion · Merge · Quick · Heap — plus Race Mode 🏁**

[🚀 Try the Live Demo](https://numman07.github.io/sorting-algorithm-visualizer/) &nbsp;·&nbsp; [📖 How to Use](#-how-to-use) &nbsp;·&nbsp; [🏁 Race Mode](#-race-mode) &nbsp;·&nbsp; [🤝 Contributing](#-contributing)

</div>

---

> [!TIP]
> **Best demo:** set the pattern to **Reversed**, size to **100 bars**, then run **Bubble vs Quick** in Race Mode. The gap between O(n²) and O(n log n) is something you can actually *feel*.

<!-- Animated demo GIF — placeholder: record the live site and save it as docs/demo.gif, then uncomment the line below. -->
<!-- ![Sorting Algorithm Visualizer demo](docs/demo.gif) -->
> 🎬 **Demo GIF coming soon** — a short screen recording of a live sort will be added as `docs/demo.gif`.

## 📑 Table of Contents

- [✨ Features](#-features)
- [📊 Algorithm Comparison](#-algorithm-comparison)
- [🚀 How to Run](#-how-to-run)
- [🎮 How to Use](#-how-to-use)
- [🏁 Race Mode](#-race-mode)
- [📸 Screenshots](#-screenshots)
- [🧩 Project Structure](#-project-structure)
- [🛠 Tech Stack](#-tech-stack)
- [💡 Interview Tips](#-interview-tips)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## ✨ Features

| Feature | What it does |
| --- | --- |
| 🎞️ **Live bar animation** | Every comparison and swap is drawn in real time — yellow = comparing, red = swapping, purple = pivot / key, green = sorted |
| 🔢 **6 algorithms** | Bubble, Selection, Insertion, Merge, Quick and Heap Sort, each with its own tab |
| ⏯️ **Play / Pause / Step** | Run it, freeze it, or walk through it one single step at a time |
| 📊 **Live stats** | Comparisons, swaps / writes and elapsed time, updated on every step |
| 🧩 **5 data patterns** | Random, nearly sorted, reversed (worst case), few unique values, already sorted |
| 🎚️ **Size & speed sliders** | 10–140 bars, and full speed control |
| 📝 **Live pseudocode** | The current line of pseudocode lights up as the algorithm runs |
| 🧠 **Complexity + interview tips** | Best / average / worst case, space, stability, and a tip for each algorithm |
| 🔊 **Sound** | Optional Web Audio tones — pitch follows bar height |
| 🏁 **Race Mode** | Two algorithms, the exact same array, one winner |
| 📱 **Responsive + dark mode** | Works on phone and desktop, follows your system theme |
| ⚡ **Zero dependencies** | Vanilla HTML / CSS / JavaScript — no build step, no framework |

## 📊 Algorithm Comparison

| Algorithm | Best | Average | Worst | Space | Stable? | Best for |
| --- | --- | --- | --- | --- | --- | --- |
| **Bubble** | O(n) | O(n²) | O(n²) | O(1) | ✅ Yes | Teaching |
| **Selection** | O(n²) | O(n²) | O(n²) | O(1) | ❌ No | Few swaps needed |
| **Insertion** | O(n) | O(n²) | O(n²) | O(1) | ✅ Yes | Small / nearly sorted |
| **Merge** | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ Yes | Guaranteed speed, linked lists |
| **Quick** | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ No | General purpose, fastest in practice |
| **Heap** | O(n log n) | O(n log n) | O(n log n) | O(1) | ❌ No | Priority queues, guaranteed O(n log n) |

<details>
<summary>🤔 <b>Which one should I actually use?</b></summary>

- **General purpose:** Quick Sort (fastest in practice, in-place) — or your language's built-in sort.
- **Guaranteed O(n log n) + stability:** Merge Sort.
- **Guaranteed O(n log n) + O(1) space:** Heap Sort.
- **Nearly sorted / tiny arrays:** Insertion Sort — real libraries switch to it for small chunks.
- **Never in production:** Bubble Sort and Selection Sort — great for learning, too slow for real data.

</details>

## 🚀 How to Run

No install, no build, no server needed.

```bash
# 1. Clone the repo
git clone https://github.com/Numman07/sorting-algorithm-visualizer.git

# 2. Open it
cd sorting-algorithm-visualizer

# 3. Just open index.html in your browser — that's it.
#    Or serve it locally:
python3 -m http.server 8000
#    then visit http://localhost:8000
```

> 🌐 **Live demo:** https://numman07.github.io/sorting-algorithm-visualizer/

## 🎮 How to Use

| Control | What it does |
| --- | --- |
| Algorithm tabs | Pick Bubble, Selection, Insertion, Merge, Quick or Heap |
| Array pattern | Random / Nearly sorted / Reversed / Few unique / Already sorted |
| Size slider | 10–140 bars |
| Speed slider | Slow it down to study, or speed it up to race |
| ↻ Shuffle | Generate a fresh array with the current pattern |
| ▶ Run sort | Start (or resume) the animation |
| ⏸ Pause | Freeze mid-sort — stats stay live |
| Step → | Advance exactly one comparison / swap |
| 🔊 Sound | Pitch rises with bar height |
| `Space` | Play / pause |
| `R` | Shuffle |

<details>
<summary>🎨 <b>What do the colours mean?</b></summary>

| Colour | Meaning |
| --- | --- |
| 🔵 Blue | Unsorted bar |
| 🟡 Yellow | Currently being compared |
| 🔴 Red | Just swapped / written |
| 🟣 Purple | Pivot (Quick Sort) or key (Insertion Sort) |
| 🟢 Green | Sorted — sweeps in at the end |

</details>

## 🏁 Race Mode

1. Tick **Race mode — run two algorithms on the same data**.
2. Pick a **Left racer** and a **Right racer** (default: Bubble vs Quick).
3. Press **🏁 Start race**.

Both algorithms get the **exact same shuffled array** and run at the same speed. The winner is decided by **comparisons** — fewer wins. Watch swaps too: Merge Sort writes a lot, Quick Sort swaps in place.

<details>
<summary>🧪 <b>Experiments to try</b></summary>

- **Reversed, 100 bars, Bubble vs Quick** — watch O(n²) lose badly.
- **Already sorted, Bubble vs Selection** — Bubble's swapped-flag early exit makes it O(n); Selection still scans everything.
- **Few unique values, Quick vs Merge** — see how duplicates change the race.
- **Nearly sorted, Insertion vs Heap** — Insertion shines on nearly-sorted data.

</details>

## 📸 Screenshots

Real captures from the live app, saved in [`docs/screenshots/`](docs/screenshots/).

### Main view — Bubble Sort

![Sorting Visualizer main view — Bubble Sort with 64 bars, controls and live stats](docs/screenshots/main-view.jpg)

### Race Mode — Bubble vs Quick

![Sorting Visualizer Race Mode — Bubble Sort vs Quick Sort on the same data, with live comparisons and swaps](docs/screenshots/race-mode.jpg)

## 🧩 Project Structure

```
sorting-algorithm-visualizer/
├── index.html                  # Page structure only — links to css/js
├── css/
│   └── style.css               # All styling: bars, colours, layout, dark mode
├── js/
│   ├── app.js                  # Main controller: array, controls, animation loop, stats
│   ├── pseudocode.js           # Pseudocode + complexity / tips data per algorithm
│   ├── race.js                 # Race Mode — two algorithms, same array
│   ├── sound.js                # Web Audio tones, pitch follows bar height
│   └── algorithms/             # One generator file per algorithm
│       ├── bubble.js           # Bubble Sort (+ swapped-flag early exit)
│       ├── selection.js        # Selection Sort
│       ├── insertion.js        # Insertion Sort
│       ├── merge.js            # Merge Sort (divide & conquer)
│       ├── quick.js            # Quick Sort (last-element pivot)
│       └── heap.js             # Heap Sort (max-heap)
├── docs/
│   └── screenshots/            # Real screenshots from the live app
│       ├── main-view.jpg       # Main view — Bubble Sort, 64 bars
│       └── race-mode.jpg       # Race Mode — Bubble vs Quick
├── .gitignore
├── LICENSE                     # MIT
└── README.md
```

<details>
<summary>⚙️ <b>How does it work under the hood?</b></summary>

Each algorithm is written as a **JavaScript generator** (`function*`). Instead of sorting instantly, it `yield`s one step at a time — a compare, a swap, or a mark-as-sorted. The animation loop in `app.js` pulls the next step, updates the bars and the counters, waits according to the speed slider, and pulls the next one. That is why Pause and Step show the *real* logic, not a pre-recorded animation.

</details>

## 🛠 Tech Stack

| | |
| --- | --- |
| **Language** | Vanilla JavaScript (ES6 generators) |
| **Markup / Style** | HTML5, CSS3 (custom properties, dark mode via `prefers-color-scheme`) |
| **Audio** | Web Audio API |
| **Fonts** | IBM Plex Sans + IBM Plex Mono (Google Fonts) |
| **Hosting** | GitHub Pages — static, no backend |

## 💡 Interview Tips

<details>
<summary><b>Bubble Sort</b></summary>
Easy to explain but slow. Mention you'd never use it on large data — that honesty scores points.
</details>

<details>
<summary><b>Selection Sort</b></summary>
If a question says "minimise writes / swaps", this is your answer — it swaps at most once per pass.
</details>

<details>
<summary><b>Insertion Sort</b></summary>
Real sort implementations (TimSort, introsort) switch to Insertion Sort for tiny subarrays — mention that hybrid trick.
</details>

<details>
<summary><b>Merge Sort</b></summary>
Stable and predictable. If an interviewer asks for guaranteed O(n log n) + stability, this is it.
</details>

<details>
<summary><b>Quick Sort</b></summary>
Its worst case is the trap. Say: "use a random or median-of-three pivot to make O(n²) vanishingly unlikely."
</details>

<details>
<summary><b>Heap Sort</b></summary>
Gives you Merge Sort's guarantee without its memory. Perfect answer when space is tight.
</details>

## 🤝 Contributing

Contributions are welcome! Ideas that fit this project:

- 🎨 A new visualisation theme
- ➕ Another algorithm (e.g. TimSort, Radix Sort, Shell Sort)
- 📊 A step-by-step "explain this step" mode
- 🌍 Translations of the UI text

Open an issue first to discuss what you'd like to change, then send a pull request.

## 📄 License

MIT — see [LICENSE](LICENSE). Copyright © 2026 MD. NUMMAN.

---

<div align="center">

**If this helped you learn sorting, ⭐ star the repo!**

Made with vanilla JavaScript · No frameworks were harmed in the making of this visualizer

</div>
