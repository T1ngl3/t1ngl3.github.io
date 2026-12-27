// ==========================================
// PUZZLE CONFIGURATION
// ==========================================

// Edit the clues and answers here.

const puzzles = [

    {
        clue: "Matrosen ohne Blumen überholen statische Automobil Maschine. (7)",
        answer: "AUTOMAT"
    },

    {
        clue: "Räuber durchmischen Party mit 1 = y. (5)",
        answer: "PIRAT"
    },

    {
        clue: "Vater beginnt Geige ohne G und E auf englisch nachzuahmen. (7)",
        answer: "PAPAGEI"
    }

];


// Text revealed after two correct answers

const hiddenMessage =
    "Gratulation! Bitte schreib mir eine Nachricht mit dem Passwort -Schnitzeljagd- (du weißt doch hoffentlich wer ich bin oder?).";

    // Additional message revealed after all three answers
const finalMessage =
    "Gratulation! Bitte schreib mir das supergeheime Codewort -Blackbeard- >:D";

// Number of correct answers required

const requiredCorrectAnswers = 2;

const finalSound = new Audio("sounds/success.mp3");


// ==========================================
// BACKGROUND IMAGE SIZING
// ==========================================

const backgroundImage = document.querySelector('.main-image');
const imageFrame = document.querySelector('.image-frame');


function resizeBackground() {

    if (!backgroundImage.naturalWidth) {
        return;
    }

    const imageRatio =
        backgroundImage.naturalWidth /
        backgroundImage.naturalHeight;

    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    const screenRatio = screenWidth / screenHeight;

    let width;
    let height;

    if (imageRatio > screenRatio) {

        width = screenWidth;
        height = width / imageRatio;

    } else {

        height = screenHeight;
        width = height * imageRatio;

    }

    imageFrame.style.width = `${width}px`;
    imageFrame.style.height = `${height}px`;
}


// ==========================================
// IMAGE LOADING
// ==========================================

if (backgroundImage.complete && backgroundImage.naturalWidth) {

    resizeBackground();

} else {

    backgroundImage.addEventListener('load', resizeBackground, {
        once: true
    });

}


window.addEventListener('resize', resizeBackground);


// ==========================================
// GENERATE PUZZLES
// ==========================================

const puzzleContainer =
    document.getElementById('puzzle-container');

let correctAnswers = 0;


puzzles.forEach((puzzle, index) => {

    const section = document.createElement('div');
    section.className = 'puzzle-section';


    // Clue
    const clue = document.createElement('p');

    clue.className = 'puzzle-clue';
    clue.textContent = puzzle.clue;


    // Letter container
    const inputContainer = document.createElement('div');

    inputContainer.className = 'answer-input';


    const letters = [];


    // Create individual letter boxes
    for (let i = 0; i < puzzle.answer.length; i++) {

        const letter = document.createElement('input');

        letter.className = 'answer-letter';

        letter.type = 'text';
        letter.maxLength = 1;

        letter.autocomplete = 'off';
        letter.spellcheck = false;

        // Mobile keyboard settings
        letter.inputMode = "text";
        letter.enterKeyHint = "done";

        letter.setAttribute('aria-label', `Letter ${i + 1}`);

        letters.push(letter);

        inputContainer.appendChild(letter);

    }


    section.appendChild(clue);
    section.appendChild(inputContainer);

    puzzleContainer.appendChild(section);


    // ======================================
    // LETTER INPUT
    // ======================================

    letters.forEach((letter, i) => {

        letter.addEventListener('input', function() {

    letter.value = letter.value
        .replace(/[^a-zA-Z]/g, '')
        .toUpperCase()
        .slice(-1);

    if (letter.value && i < letters.length - 1) {

        letters[i + 1].focus();

    }

    // Automatically check when the final letter is entered
    if (letter.value && i === letters.length - 1) {

        checkAnswer(letters, puzzle);

    }

});


        // Backspace navigation
        letter.addEventListener('keydown', function(event) {

            if (event.key === 'Backspace' && !letter.value && i > 0) {

                letters[i - 1].focus();

            }

            // Enter checks answer
            if (event.key === 'Enter') {

                event.preventDefault();

                checkAnswer(letters, puzzle);

            }

            // Arrow navigation
            if (event.key === 'ArrowLeft' && i > 0) {

                letters[i - 1].focus();

            }

            if (event.key === 'ArrowRight' && i < letters.length - 1) {

                letters[i + 1].focus();

            }

        });

    });

});


// ==========================================
// CHECK ANSWER
// ==========================================

function checkAnswer(letters, puzzle) {

    // Ignore already solved puzzles
    if (letters[0].disabled) {
        return;
    }

    const userAnswer = letters
        .map(letter => letter.value)
        .join('')
        .toUpperCase();

    const correctAnswer = puzzle.answer.toUpperCase();


    // Correct answer
    if (userAnswer === correctAnswer) {

        letters.forEach(letter => {

            letter.classList.remove('wrong');
            letter.classList.add('correct');

            letter.disabled = true;

        });

        correctAnswers++;


        // Check unlock condition
        if (correctAnswers >= requiredCorrectAnswers) {
            revealHiddenText();
        }

        if (correctAnswers === puzzles.length) {
            revealFinalMessage();
        }

    } else {

        // Incorrect answer
        letters.forEach(letter => {

            letter.classList.remove('correct');
            letter.classList.add('wrong');

        });


        // Reset after feedback
        setTimeout(() => {

            letters.forEach(letter => {

                letter.classList.remove('wrong');
                letter.value = '';

            });

            letters[0].focus();

        }, 600);

    }

}


// ==========================================
// REVEAL HIDDEN TEXT
// ==========================================

function revealHiddenText() {

    const hiddenText =
        document.getElementById('hidden-text');

    const revealMessage =
        document.getElementById('reveal-message');

    revealMessage.textContent = hiddenMessage;

    hiddenText.classList.add('visible');

}

// ==========================================
// REVEAL FINAL MESSAGE
// ==========================================

function revealFinalMessage() {

    // Play final sound
    finalSound.currentTime = 0;
    finalSound.play();

    // Create final message
    const finalText = document.createElement('p');

    finalText.textContent = finalMessage;

    finalText.className = 'final-message';

    document.querySelector('.cryptic-container')
        .appendChild(finalText);

}