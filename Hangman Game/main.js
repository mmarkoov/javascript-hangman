// Separate arrays for words, categories, and hints
let words = ["titanic", "avatar", "lionking", "friends", "breakingbad"];
let categories = ["Movies", "Movies", "Movies", "TV Shows", "TV Shows"];
let hints = [
    "A famous ship that sank.",
    "A blue alien-themed movie.",
    "A Disney movie about a lion.",
    "A popular sitcom about 6 friends.",
    "A teacher turns into a drug lord."
];

let chosenWord = "";
let chosenCategory = "";
let chosenHint = "";
let guessedWord = [];
let lives = 6;
let alphabet = "abcdefghijklmnopqrstuvwxyz";

let categoryElement = document.getElementById("category");
let wordElement = document.getElementById("word");
let livesElement = document.getElementById("lives");
let alphabetContainer = document.getElementById("alphabet");
let messageElement = document.getElementById("message");
let hintButton = document.getElementById("hint");
let resetButton = document.getElementById("reset");
let clueElement = document.getElementById("clue");

// Function to start the game
function startGame() {
    let randomIndex = Math.floor(Math.random() * words.length);
    chosenWord = words[randomIndex];
    chosenCategory = categories[randomIndex];
    chosenHint = hints[randomIndex];
    guessedWord = [];
    for (let i = 0; i < chosenWord.length; i++) {
        guessedWord.push("_");
    }
    lives = 6;

    // Update the UI
    categoryElement.textContent = chosenCategory;
    wordElement.textContent = guessedWord.join(" ");
    livesElement.textContent = lives;
    clueElement.textContent = "-";
    alphabetContainer.innerHTML = "";

    // Create alphabet buttons
    for (let i = 0; i < alphabet.length; i++) {
        let letter = alphabet[i];
        let button = document.createElement("button");
        button.textContent = letter;
        button.onclick = function () {
            guessLetter(letter, button);
        };
        alphabetContainer.appendChild(button);
    }
}

// Function to handle letter guesses
function guessLetter(letter, button) {
    button.disabled = true;

    if (chosenWord.includes(letter)) {
        for (let i = 0; i < chosenWord.length; i++) {
            if (chosenWord[i] === letter) {
                guessedWord[i] = letter;
            }
        }
        wordElement.textContent = guessedWord.join(" ");
        if (guessedWord.indexOf("_") === -1) {
            messageElement.textContent = "You win!";
            disableAllButtons();
        }
    } else {
        lives--;
        livesElement.textContent = lives;
        if (lives === 0) {
            messageElement.textContent = `Game over! The word was: ${chosenWord}`;
            disableAllButtons();
        }
    }
}

// Function to show hint
hintButton.onclick = function () {
    clueElement.textContent = chosenHint;
};

// Function to disable all buttons
function disableAllButtons() {
    let buttons = alphabetContainer.getElementsByTagName("button");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }
}

// Event listener for reset button
resetButton.onclick = function () {
    startGame();
};

// Start the game initially
startGame();