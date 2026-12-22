
const guessInput = document.getElementById("guessInput");
const guessForm = document.getElementById("guessForm");
const guessBtn = document.getElementById("guessBtn");

const message = document.getElementById("message");
const numberDisplay = document.getElementById("numberDisplay");

const scoreDisplay = document.getElementById("score");
const attemptsDisplay = document.getElementById("attempts");
const bestScoreDisplay = document.getElementById("bestScore");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const restartBtn = document.getElementById("restartBtn");

let secretNumber;
let attempts = 7;
let score = 100;
let gameOver = false;

let bestScore = Number(localStorage.getItem("bestScore")) || 0;

bestScoreDisplay.innerText = bestScore;


// START GAME

function startGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;
    console.log(secretNumber+5);

    attempts = 7;
    score = 100;
    gameOver = false;

    scoreDisplay.innerText = score;
    attemptsDisplay.innerText = attempts;

    numberDisplay.innerText = "?";

    message.innerHTML = "💡 Enter your guess to get started!";

    guessInput.value = "";
    guessInput.disabled = false;
    guessBtn.disabled = false;

    progressFill.style.width = "0%";
    progressText.innerText = "0 / 7";

    guessInput.focus();
}


// CHECK GUESS

guessForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (gameOver) return;

    const guess = Number(guessInput.value);

    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 100
    ) {
        message.innerHTML = "⚠️ Please enter a number between 1 and 100!";
        return;
    }

    attempts--;

    attemptsDisplay.innerText = attempts;

    let usedAttempts = 7 - attempts;

    progressFill.style.width = (usedAttempts / 7 * 100) + "%";

    progressText.innerText = usedAttempts + " / 7";


    // CORRECT GUESS

    if (guess === secretNumber) {

        gameOver = true;

        numberDisplay.innerText = secretNumber;

        numberDisplay.classList.remove("pop");
        void numberDisplay.offsetWidth;
        numberDisplay.classList.add("pop");

        message.innerHTML = "🎉 Amazing! You guessed the correct number!";

        // Bonus based on remaining attempts
        score = score + (attempts * 20);

        scoreDisplay.innerText = score;

        if (score > bestScore) {

            bestScore = score;

            localStorage.setItem("bestScore", bestScore);

            bestScoreDisplay.innerText = bestScore;
        }

        guessBtn.disabled = true;
        guessInput.disabled = true;

    }

    // WRONG GUESS

    else {

        score = Math.max(0, score - 10);

        scoreDisplay.innerText = score;

        if (attempts === 0) {

            gameOver = true;

            numberDisplay.innerText = secretNumber;

            message.innerHTML = "😢 Game Over! The number was " + secretNumber;

            guessBtn.disabled = true;
            guessInput.disabled = true;

        }

        else if (guess > secretNumber) {

            message.innerHTML = "📉 Too High! Try a smaller number.";

        }

        else {

            message.innerHTML = "📈 Too Low! Try a bigger number.";

        }

    }

    guessInput.value = "";

});


// RESTART GAME

restartBtn.addEventListener("click", startGame);


// INITIALIZE

startGame();
