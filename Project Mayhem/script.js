document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('start-button');
    const storyDiv = document.getElementById('story');
    const puzzlesContainer = document.getElementById('puzzles-container');
    const timerElement = document.getElementById('timer');

    let timerInterval;

    startButton.addEventListener('click', () => {
        storyDiv.classList.add('hidden');
        puzzlesContainer.classList.remove('hidden');
        startTimer(59, 59);
    });

    function startTimer(minutes, seconds) {
        timerInterval = setInterval(() => {
            seconds--;
            if (seconds < 0) {
                minutes--;
                seconds = 59;
            }

            if (minutes < 0) {
                clearInterval(timerInterval);
                timerElement.textContent = "00:00";
                alert("Time's up! E-Corp's security team caught you!");
                return;
            }

            const formattedMinutes = String(minutes).padStart(2, '0');
            const formattedSeconds = String(seconds).padStart(2, '0');
            timerElement.textContent = `${formattedMinutes}:${formattedSeconds}`;
        }, 1000);
    }
});

function checkPuzzle1() {
    const answer = document.getElementById('puzzle-1-input').value.trim().toLowerCase();
    if (answer === "you do not talk about fight club") {
        document.getElementById('puzzle-1').classList.add('hidden');
        document.getElementById('puzzle-2').classList.remove('hidden');
    } else {
        alert("Incorrect. You have broken the first rule.");
    }
}

function checkPuzzle2() {
    const answer = document.getElementById('puzzle-2-input').value.trim().toLowerCase();
    if (answer === "anything") {
        document.getElementById('puzzle-2').classList.add('hidden');
        document.getElementById('puzzle-3').classList.remove('hidden');
    } else {
        alert("Incorrect. That's not how the quote ends. Remember what you're free to do.");
    }
}

function checkPuzzle3() {
    const answer = document.getElementById('puzzle-3-input').value.trim().toLowerCase();
    if (answer === "tyler durden") {
        document.getElementById('puzzle-3').classList.add('hidden');
        document.getElementById('puzzle-4').classList.remove('hidden');
    } else {
        alert("Incorrect. The true leader doesn't report to anyone. Trace the hierarchy.");
    }
}

function checkPuzzle4() {
    const answer = document.getElementById('puzzle-4-input').value.trim().toLowerCase();
    // The Base64 string 'cXNwampkdQ==' decodes to 'qspkfdu'.
    // A Caesar cipher shift of -1 on 'qspkfdu' decodes to 'project'.
    if (answer === "project") {
        document.getElementById('puzzle-4').classList.add('hidden');
        document.getElementById('puzzle-5').classList.remove('hidden');
    } else {
        alert("Incorrect. Remember the order of operations: decode from Base64 first, then decipher the text.");
    }
}

function checkPuzzle5() {
    const answer = document.getElementById('puzzle-5-input').value.trim().toLowerCase();
    if (answer === "mayhem") {
        document.getElementById('puzzle-5').classList.add('hidden');
        document.getElementById('final-screen').classList.remove('hidden');
        // Stop the timer as the game is won
        const timerElement = document.getElementById('timer');
        timerElement.style.color = '#00ff00'; // Change timer to green to show success
        clearInterval(timerInterval); // Properly stop the timer

    } else {
        alert("Incorrect. The secret is in the image, but not visible to the naked eye. What tools can see what you can't?");
    }
}

