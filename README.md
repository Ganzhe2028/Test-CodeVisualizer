# Merge Sort Semantic Zoom Visualizer

This project is a React-based "Code Execution Visualizer" demo that provides a semantic-zoom experience of the Merge Sort execution process. It smoothly transitions between high-level algorithmic topology and low-level memory snapshots as the user scrolls.

## 🌟 Overview

The visualizer implements a continuous depth axis (`zDepth`: 0 to 3000), broken into three primary layers:

1. **L1 (0-999): Macro Topology** - A high-level view of the array splitting and merging processes.
2. **L2 (1000-1999): Source Code** - An AST-level step-through of the `merge` sorting method.
3. **L3 (2000-3000): Memory Snapshot** - A detailed runtime visualization tracking variables (`i`, `j`, `k`) and subarrays (`left`, `right`).

Transitions feel physically continuous across the z-axis using cross-fades and scale transforms powered by Framer Motion, relying on global wheel inputs rather than native vertical scrolling.

## 🛠 Tech Stack

- **Framework**: React + Vite
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS
- **Testing**: Vitest (`npm run test`)

## 📦 Installation & Setup

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Run Development Server**

   ```bash
   npm run dev
   ```

   Open `http://localhost:5173` in your browser.

3. **Run Tests**
   ```bash
   npm run test
   ```

## 🏗 Architecture & Guidelines

For detailed implementation contracts, performance requirements, and visual language rules, please see [AGENTS.md](AGENTS.md). The application maintains a strict separation of concerns, isolating rendering logic per-layer and deriving states natively from continuous Z-depth variables.
