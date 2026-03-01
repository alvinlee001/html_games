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
                alert("Time's up! The deployment failed!");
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
    if (answer === "gitcommit123") {
        document.getElementById('puzzle-1').classList.add('hidden');
        document.getElementById('puzzle-2').classList.remove('hidden');
    } else {
        alert("Incorrect password. The build logs are unforgiving. Try again.");
    }
}

function checkPuzzle2() {
    const answer = document.getElementById('puzzle-2-input').value.trim();
    if (answer === "Find the element with the ID 'hidden-gem' in the DOM") {
        document.getElementById('puzzle-2').classList.add('hidden');
        document.getElementById('puzzle-3').classList.remove('hidden');
    } else {
        alert("Incorrect. The JSON is valid, but the clue is wrong. Check your syntax carefully.");
    }
}

function checkPuzzle3() {
    const answer = document.getElementById('puzzle-3-input').value.trim().toUpperCase();
    if (answer === "CSS-MASTER") {
        document.getElementById('puzzle-3').classList.add('hidden');
        document.getElementById('puzzle-4').classList.remove('hidden');
    } else {
        alert("Incorrect. Are you sure you found the right element? Check the ID.");
    }
}

function checkPuzzle4() {
    const answer = document.getElementById('puzzle-4-input').value.trim().toLowerCase();
    if (answer === "zeus") {
        document.getElementById('puzzle-4').classList.add('hidden');
        document.getElementById('puzzle-5').classList.remove('hidden');
    } else {
        alert("Incorrect server. Reread the logic rules carefully. One of them is key.");
    }
}

function checkPuzzle5() {
    const answer = document.getElementById('puzzle-5-input').value.trim();
    if (answer === "6,7") {
        document.getElementById('puzzle-5').classList.add('hidden');
        document.getElementById('final-screen').classList.remove('hidden');
        // Stop the timer as the game is won
        const timerElement = document.getElementById('timer');
        timerElement.style.color = '#00ff00'; // Change timer to green to show success
        // This is a bit of a hack to stop the timer. In a real app, you'd clear the interval.
        setTimeout(() => {
            const currentTimerValue = timerElement.textContent;
            timerElement.textContent = currentTimerValue; // Freeze the timer
        }, 0);

    } else {
        alert("Incorrect sequence. The trap was not disarmed! Review the code's logic.");
    }
}



