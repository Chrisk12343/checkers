# Checkers Game

A browser-based implementation of the classic board game Checkers, built with HTML, CSS, and JavaScript.

## Project Overview

This project implements an interactive 8x8 checkers board where players can engage in a game of Checkers. The game board is dynamically generated using JavaScript, styled with CSS, and runs entirely in the browser.

## Files

- **checkers.html** - Main HTML file containing the page structure and layout
- **checkers.js** - JavaScript file that handles board generation, game logic, and piece movement
- **Checkers.css** - CSS file for styling the board, squares, and pieces

## Features

- 8x8 checkerboard with alternating colored squares
- Dynamically generated game pieces for both players
- Interactive board where players can click squares to move pieces
- Clean, styled interface for an optimal user experience

## How to Play

1. Open `checkers.html` in a web browser
2. Click on a checkers piece to select it
3. Click on a highlighted square to move your piece
4. Follow traditional checkers rules to capture opponent pieces and advance toward the back row

## Game Setup

- **Player 1 (Light Pieces)**: Controls the 'i' pieces at the bottom of the board
- **Player 2 (Dark Pieces)**: Controls the 'b' pieces at the top of the board
- Empty squares in the middle rows allow for initial movement flexibility

## Technical Details

- The board is represented as an 8x8 array with piece identifiers ('i' for one player, 'b' for the other)
- Each square receives a unique ID based on its row and column position
- Alternating squares are made clickable to enable piece movement
- The game uses DOM manipulation to dynamically create and manage board elements

## Getting Started

1. Extract or navigate to the project directory
2. Open `checkers.html` in your preferred web browser
3. Start playing!

## Browser Compatibility

This game requires a modern web browser with support for:
- HTML5
- CSS3
- JavaScript ES6

## Future Enhancements

- Implement game rules and piece validation
- Add piece capture mechanics
- Add king piece promotion
- Implement turn-based player logic
- Add a score tracker
- Include undo/reset functionality
