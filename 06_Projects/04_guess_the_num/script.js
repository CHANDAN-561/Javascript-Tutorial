let randomNumber = Math.floor((Math.random() * 100) + 1);
const guessField = document.getElementById('guess-field');
const guessButton = document.getElementById('submit-guess');
const statusMessage = document.getElementById('message');
const remainingGuess = document.getElementById('remaining');
const previousGuesses = document.getElementById('guesses');
const newGameButton = document.getElementById('newGame-button');
let guessHistory = [];
let guessesLeft = 10;

guessButton.addEventListener('click', function(event){
    event.preventDefault();

    evaluateInput(parseInt(guessField.value));
    guessField.value = '';
    guessField.focus();
});

newGameButton.addEventListener('click', function(event) {
    event.preventDefault();
    newGame();
});

function evaluateInput(userInput) {
    if(isNaN(userInput) || userInput <= 0 || userInput > 100 ) {
        displayMessage('Invalid Guess!');
    } else {
        reduceGuess();
        displayGuessHistory(userInput);
        checkGuess(userInput);
    };
};

function checkGuess(guess) {
    if (guess === randomNumber) {
        onWin();
    } else if (guessesLeft === 0){
        onLose();
    } else if (guess < randomNumber) {
        displayMessage('You guessed lower');
    } else {
        displayMessage('You guessed higher');
    };
};

function reduceGuess() {
    --guessesLeft;
    remainingGuess.textContent = guessesLeft;
};

function displayMessage(message) {
    statusMessage.textContent = message;
};

function displayGuessHistory(guess) {
    guessHistory.push(guess);
    previousGuesses.textContent = guessHistory.join(' | ');
};


function onWin() {
    if (guessesLeft == 9) {
    displayMessage(`Damn! first try, It was ${randomNumber}, LUCK!!`);
    } else if (guessesLeft == 0) {
    displayMessage(`Phew!! that was close. It really was ${randomNumber}`);
    } else {
    displayMessage(`Yayy!! you guessed it. It was ${randomNumber}`);
    };
    endGame();
};

function onLose() {
    displayMessage(`Oops!! the number was ${randomNumber}`);
    endGame();
};

function disableFields() {
    guessField.setAttribute('disabled', '');
    guessField.style.cursor = 'not-allowed';
    guessButton.setAttribute('disabled', '');
    guessButton.style.cursor = 'not-allowed';
};
    
function endGame() {
    disableFields();
    newGameButton.style.display = 'block';
};

function newGame() {
    randomNumber = Math.floor((Math.random() * 100) + 1);
    guessHistory = [];
    guessesLeft = 10;
    statusMessage.textContent = '';
    previousGuesses.textContent = 'No guesses yet';
    remainingGuess.textContent = 10;
    guessField.removeAttribute('disabled');
    guessField.style.cursor = '';
    guessButton.removeAttribute('disabled');
    guessButton.style.cursor = '';
    newGameButton.style.display = 'none';
    guessField.focus();
};