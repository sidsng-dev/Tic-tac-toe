# Tic-Tac-Toe Infinity

A responsive React + Vite + Tailwind CSS web game featuring **Infinity Mode** (vanishing 4th mark), **Classic 3×3**, **Vs Bot** and **2-Player** modes, custom player names, a **15-second turn timer**, **Dark & Light** themes, a **Winner Celebration** screen, and Web Audio sound effects.

## Features

* **Infinity Mode:** Each player can keep up to 3 active marks on the board. Placing a 4th mark removes your oldest mark (`1st`), preventing stalemate draws.
* **Classic 3×3 Mode:** Traditional 3-in-a-row win and draw rules.
* **Bot & 2-Player Modes:** Play against an adaptive bot or enter custom names for Player 1 (`X`) and Player 2 (`O`). Opponent mode stays locked during an active round until you restart or return to Home.
* **15-Second Turn Timer:** Optional per-turn countdown with progress bar and automatic fallback move on timeout.
* **Dark & Light Mode:** Toggle between dark and light surfaces with a subtle dot-grid backdrop.
* **Undo, Rematch & Celebration Screen:** Step back moves with **Undo**, view a dedicated winner modal on round completion, and track scores per matchup.

## Project Structure

```text
tictactoe-infinity/
├── public/
├── src/
│   ├── components/
│   │   ├── BoardTile.jsx
│   │   ├── GameBoard.jsx
│   │   ├── GameScreen.jsx
│   │   ├── StartScreen.jsx
│   │   └── WinnerModal.jsx
│   ├── context/
│   │   └── GameContext.jsx
│   ├── hooks/
│   │   └── useAudio.js
│   ├── logic/
│   │   ├── aiBot.js
│   │   ├── gameRules.js
│   │   └── infinityMode.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js

Getting Started
Install dependencies:
Bash
npm install
Start the development server:
Bash
npm run dev