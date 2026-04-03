const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");
const restart = document.getElementById("restart");
const line = document.getElementById("line");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

// Winning patterns with line transform
const winPatterns = [
    {pattern:[0,1,2], transform:"translateY(60px) rotate(0deg) scaleX(1)"},
    {pattern:[3,4,5], transform:"translateY(180px) rotate(0deg) scaleX(1)"},
    {pattern:[6,7,8], transform:"translateY(300px) rotate(0deg) scaleX(1)"},
    {pattern:[0,3,6], transform:"translateX(60px) rotate(90deg) scaleX(1)"},
    {pattern:[1,4,7], transform:"translateX(180px) rotate(90deg) scaleX(1)"},
    {pattern:[2,5,8], transform:"translateX(300px) rotate(90deg) scaleX(1)"},
    {pattern:[0,4,8], transform:"translate(60px, 60px) rotate(45deg) scaleX(1.5)"},
    {pattern:[2,4,6], transform:"translate(60px, 180px) rotate(-45deg) scaleX(1.5)"}
];

function checkWin() {
    for(let w of winPatterns) {
        const [a,b,c] = w.pattern;
        if(board[a] && board[a] === board[b] && board[a] === board[c]) {
            gameActive = false;
            status.innerText = `Player ${currentPlayer} won! 🎉`;

            // Show winning line animation
            line.style.display = "block";
            line.style.transform = w.transform;

            // 🎊 Confetti effect
            confetti({
               particleCount: 150,
               colors: ['#ff0', '#f0f', '#0ff', '#ff7f50'],
               spread: 80,
               origin: { y: 0.6 }
            });

            return true;
        }
    }

    if(!board.includes("")) {
        gameActive = false;
        status.innerText = "It's a draw! 🤝";
    }
    return false;
}

function handleClick(e) {
    const index = e.target.dataset.index;
    if(board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    e.target.innerText = currentPlayer;

    // Add class for color and animation
    e.target.classList.add(currentPlayer.toLowerCase()); // "x" or "o"

    if(!checkWin()) {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        status.innerText = `Player ${currentPlayer}'s turn`;
    }
}
function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    status.innerText = "Player X's turn";
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove("x", "o");
    });
    line.style.display = "none";
    line.style.transform = "none";
}

const playerTurn = document.getElementById("player-turn");

function updateTurnDisplay() {
    playerTurn.innerText = currentPlayer;
    // Remove previous classes
    playerTurn.classList.remove("turn-x", "turn-o");

    // Add new class based on player
    if(currentPlayer === "X") {
        playerTurn.classList.add("turn-x");
    } else {
        playerTurn.classList.add("turn-o");
    }
}
if(!checkWin()) {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateTurnDisplay();
}
updateTurnDisplay();


cells.forEach(cell => cell.addEventListener("click", handleClick));
restart.addEventListener("click", restartGame);