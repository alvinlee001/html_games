document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('start-button');
    const introDiv = document.getElementById('intro');
    const modulesContainer = document.getElementById('modules-container');
    const timerElement = document.getElementById('timer');

    let timerInterval;

    startButton.addEventListener('click', () => {
        introDiv.classList.add('hidden');
        modulesContainer.classList.remove('hidden');
        document.getElementById('module-1').classList.remove('hidden');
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
                alert("BOOM! The logic bomb detonated.");
                return;
            }

            const formattedMinutes = String(minutes).padStart(2, '0');
            const formattedSeconds = String(seconds).padStart(2, '0');
            timerElement.textContent = `${formattedMinutes}:${formattedSeconds}`;
        }, 1000);
    }
});

function checkModule1() {
    const answer = document.getElementById('module-1-input').value.trim().toLowerCase();
    // Rule: If there is exactly one red wire, cut the last wire. (black)
    if (answer === "black") {
        document.getElementById('module-1').classList.add('hidden');
        document.getElementById('module-2').classList.remove('hidden');
    } else {
        alert("Incorrect wire! The bomb is unstable!");
    }
}

function checkModule2() {
    const answer = document.getElementById('module-2-input').value.trim();
    // Rule: If they see ©, §, ★, and ¶, the correct order is: ★, ¶, §, ©
    if (answer === "★¶§©") {
        document.getElementById('module-2').classList.add('hidden');
        document.getElementById('module-3').classList.remove('hidden');
    } else {
        alert("Incorrect sequence! A loud beeping sound starts...");
    }
}

function checkModule3() {
    const answer = document.getElementById('module-3-input').value.trim().toLowerCase();
    if (answer === "protocol") {
        document.getElementById('module-3').classList.add('hidden');
        document.getElementById('final-screen').classList.remove('hidden');
        const timerElement = document.getElementById('timer');
        timerElement.style.color = '#5cb85c';
        clearInterval(timerInterval); // Properly stop the timer
    } else {
        alert("Access Denied. The AI is mocking your attempt.");
    }
}

