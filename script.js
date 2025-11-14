let positions = [0, 0, 0, 0]; 
let currentPlayer = 0;
let totalPlayers = 4;

const size = 50; // board image is 500px → 10x10 grid

// Snakes mapping: head -> tail
const snakes = {
  99: 7,
  92: 51,
  87: 24,
  63: 22,
  54: 34,
  47: 19,
  26: 5
};

// Ladders mapping: bottom -> top
const ladders = {
  4: 56,
  12: 50,
  14: 55,
  17: 74,
  22: 58,
  41: 79,
  44: 95,
  65: 85
};

document.getElementById("rollBtn").addEventListener("click", rollDice);

function rollDice() {
  let dice = Math.floor(Math.random() * 6) + 1;
  document.getElementById("diceResult").textContent = "Dice: " + dice;

  let player = currentPlayer;
  let pos = positions[player];

  if (pos === 0 && dice !== 6) {
    nextTurn();
    return;
  }

  if (pos === 0 && dice === 6) {
    pos = 1;
  } else {
    pos += dice;
  }

  if (pos > 100) pos = positions[player];

  // apply snake or ladder
  if (ladders[pos]) pos = ladders[pos];
  if (snakes[pos]) pos = snakes[pos];

  positions[player] = pos;
  moveToken(player, pos);

  if (pos === 100) {
    alert(`Player ${player + 1} Wins!`);
    return;
  }

  if (dice !== 6) nextTurn();
}

function nextTurn() {
  currentPlayer = (currentPlayer + 1) % totalPlayers;
  document.getElementById("turn").textContent =
    "Player " + (currentPlayer + 1) + "'s Turn";
}

function moveToken(player, square) {
  let token = document.getElementById("p" + (player + 1));

  if (square === 0) {
    token.style.left = "-50px";
    token.style.top = "-50px";
    return;
  }

  let row = Math.floor((square - 1) / 10);
  let col = (square - 1) % 10;

  if (row % 2 === 1) col = 9 - col;

  let x = col * size + 15;
  let y = (9 - row) * size + 15;

  token.style.left = x + "px";
  token.style.top = y + "px";
}
