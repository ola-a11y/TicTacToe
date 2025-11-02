# Tic Tac Toe (XO) Game

A feature-rich Tic Tac Toe game built with plain HTML, CSS, and Vanilla JavaScript. This project features a modern "glassmorphism" (frosted glass) design, a session score tracker, and a unique automatic turn-timer to add a layer of challenge.



---

## 🚀 Live Demo

You can view the live deployed version of this project here:
https://tictactoe-a594e.web.app/

---

## ✨ Features

* **Player Selection:** Players can choose to start as 'X' or 'O' from a welcome screen.
* **Automatic Turn Timer:** A 4-second timer bar creates pressure for each move. If a player fails to move in time, their turn is automatically skipped!
* **Session Score Counter:** Keeps track of wins for both 'X' and 'O' for the current session.
* **Animated Turn Indicator:** A sleek sliding toggle clearly indicates whose turn it is.
* **Modern UI/UX:** A beautiful and responsive "glassmorphism" interface that works on all screen sizes.
* **Win/Draw Detection:** The game logic correctly identifies all 8 winning combinations and also handles a draw (tie) game.
* **Replayability:** A "Play Again" screen appears after a win or draw, allowing players to reset the board and start a new game.

---

## 🛠️ Technologies Used

* **HTML5:** Used for the semantic structure of the game, including the start screen, game board, and winner modal.
* **CSS3:** Used for all styling, layout, and animations.
    * **CSS Grid:** For building the 3x3 game board.
    * **CSS Flexbox:** For aligning UI components.
    * **CSS Animations (`@keyframes`):** Used for the automatic turn timer bar.
    * **`backdrop-filter`:** To create the modern "frosted glass" effect.
    * **Media Queries:** To ensure the game is fully responsive on mobile and desktop.
* **Vanilla JavaScript (ES6+):**
    * Used for all game logic, including handling clicks, tracking turns, checking for wins/draws, and managing the score.
    * Uses `setTimeout` to manage the automatic turn-skipping timer.
    * Manipulates the DOM to update the UI, scores, and turn indicators dynamically.
