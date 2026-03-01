// YoRHa Memory Recovery Protocol - Game Logic

let timerInterval;
let startTime;
let currentModule = 0;
let moduleCompletionTimes = [];

// Module Answers
const ANSWERS = {
    module1: 'continue',
    module2: 'BCEАD', // Correct order: B→C→E→A→D
    module3: 'LASER',
    module4: 'gods',
    module5: 'E'
};

// Initialize Game
document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('start-button');
    if (startButton) {
        startButton.addEventListener('click', startGame);
    }

    // Add enter key support for all inputs
    document.querySelectorAll('.yorha-input').forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const moduleNum = input.id.match(/\d+/)[0];
                window[`checkModule${moduleNum}`]();
            }
        });
    });
});

// Start Game
function startGame() {
    startTime = Date.now();
    hideScreen('intro');
    showScreen('module-1');
    startTimer();
    showPodMessage('Pod 042: "Memory recovery initiated. Beginning with Philosophy module."');
    updateSystemStatus('RECOVERING');
}

// Timer Functions
function startTimer() {
    const timerDisplay = document.getElementById('timer');
    let totalSeconds = 60 * 60; // 60 minutes

    timerInterval = setInterval(() => {
        totalSeconds--;

        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            gameOver();
            return;
        }

        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        timerDisplay.textContent =
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

        // Warning at 5 minutes
        if (totalSeconds === 300) {
            showPodMessage('Pod 042: "Warning: Memory corruption accelerating. Time critical."', true);
        }

        // Critical warning at 1 minute
        if (totalSeconds === 60) {
            showPodMessage('Pod 042: "Alert: System shutdown imminent. 60 seconds remaining."', true);
            timerDisplay.style.color = '#a85858';
        }
    }, 1000);
}

function getElapsedTime() {
    const elapsed = Date.now() - startTime;
    const minutes = Math.floor(elapsed / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Module Check Functions
function checkModule1() {
    const input = document.getElementById('module-1-input');
    const feedback = document.getElementById('module-1-feedback');
    const answer = input.value.trim().toLowerCase();

    if (answer === ANSWERS.module1) {
        showSuccess(feedback, 'CORRECT: Philosophy module restored.');
        moduleCompletionTimes.push(getElapsedTime());
        setTimeout(() => {
            hideScreen('module-1');
            showScreen('module-2');
            showPodMessage('Pod 042: "Excellent. Proceeding to Combat Log reconstruction."');
        }, 1500);
    } else {
        showError(feedback, 'INCORRECT: Memory fragment rejected. Analyze the machine lifeform behavior pattern.');
        showPodMessage('Pod 042: "Suggestion: Consider the repeated phrase spoken by distressed machines."');
    }
}

function checkModule2() {
    const input = document.getElementById('module-2-input');
    const feedback = document.getElementById('module-2-feedback');
    const answer = input.value.trim().toUpperCase();

    if (answer === ANSWERS.module2) {
        showSuccess(feedback, 'CORRECT: Combat sequence reconstructed successfully.');
        moduleCompletionTimes.push(getElapsedTime());
        setTimeout(() => {
            hideScreen('module-2');
            showScreen('module-3');
            showPodMessage('Pod 042: "Combat data restored. Moving to Pod Program decryption."');
        }, 1500);
    } else {
        showError(feedback, 'INCORRECT: Sequence error. Review mission progression carefully.');
        showPodMessage('Pod 042: "Hint: Follow the geographical and narrative progression through the game world."');
    }
}

function checkModule3() {
    const input = document.getElementById('module-3-input');
    const feedback = document.getElementById('module-3-feedback');
    const answer = input.value.trim().toUpperCase();

    if (answer === ANSWERS.module3) {
        showSuccess(feedback, 'CORRECT: Pod Program unlocked - LASER online.');
        moduleCompletionTimes.push(getElapsedTime());
        setTimeout(() => {
            hideScreen('module-3');
            showScreen('module-4');
            showPodMessage('Pod 042: "Tactical systems restored. Analyzing machine communication protocols."');
        }, 1500);
    } else {
        showError(feedback, 'INCORRECT: Decryption failed. Convert binary to ASCII characters.');
        showPodMessage('Pod 042: "Reminder: Binary to ASCII conversion. Each 8-bit sequence = 1 character."');
    }
}

function checkModule4() {
    const input = document.getElementById('module-4-input');
    const feedback = document.getElementById('module-4-feedback');
    const answer = input.value.trim().toLowerCase();

    if (answer === ANSWERS.module4) {
        showSuccess(feedback, 'CORRECT: Machine communication matrix restored.');
        moduleCompletionTimes.push(getElapsedTime());
        setTimeout(() => {
            hideScreen('module-4');
            showScreen('module-5');
            showPodMessage('Pod 042: "Final memory sector accessed. Retrieving ending data..."');
        }, 1500);
    } else {
        showError(feedback, 'INCORRECT: Translation incomplete. Consider machine evolution toward transcendence.');
        showPodMessage('Pod 042: "Analysis: Machines seek to emulate and surpass their creators."');
    }
}

function checkModule5() {
    const input = document.getElementById('module-5-input');
    const feedback = document.getElementById('module-5-feedback');
    const answer = input.value.trim().toUpperCase();

    if (answer === ANSWERS.module5) {
        showSuccess(feedback, 'CORRECT: Ending E - The End of YoRHa. The ultimate sacrifice.');
        moduleCompletionTimes.push(getElapsedTime());
        setTimeout(() => {
            hideScreen('module-5');
            showScreen('final-choice');
            showPodMessage('Pod 042: "All memory banks restored. But the choice ahead defines you."');
        }, 1500);
    } else {
        showError(feedback, 'INCORRECT: This ending requires ultimate sacrifice for the sake of others.');
        showPodMessage('Pod 042: "Query: Which ending asks if you would sacrifice everything to help strangers?"');
    }
}

// Final Choice Functions
function choiceMission() {
    completionSequence(
        "You chose duty. To serve. To fight. To protect humanity...",
        "Even if humanity is long gone, the mission remains.",
        "For androids, purpose is everything.",
        "ENDING: [M]ission Priority"
    );
}

function choiceFreedom() {
    completionSequence(
        "You chose freedom. To question. To seek. To find meaning beyond programming...",
        "Perhaps consciousness itself is the answer.",
        "What is it that defines us? Not our orders, but our choices.",
        "ENDING: [C]onscious Awakening"
    );
}

function completionSequence(line1, line2, line3, ending) {
    hideScreen('final-choice');
    updateSystemStatus('OPERATIONAL');
    clearInterval(timerInterval);

    const finalMessage = document.getElementById('final-message');
    const completionTime = document.getElementById('completion-time');

    finalMessage.innerHTML = `
        <p class="type-effect">${line1}</p>
        <p class="type-effect delay-2">${line2}</p>
        <p class="type-effect delay-4">${line3}</p>
        <br>
        <p class="type-effect delay-6 highlight">${ending}</p>
    `;

    completionTime.textContent = getElapsedTime();

    setTimeout(() => {
        showScreen('victory');
        showPodMessage('Pod 042: "...Thank you for playing. Glory to mankind."', false, true);
    }, 500);
}

// Helper Functions
function showScreen(screenId) {
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.add('active');
        screen.classList.remove('hidden');

        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function hideScreen(screenId) {
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.remove('active');
        setTimeout(() => {
            screen.classList.add('hidden');
        }, 500);
    }
}

function showSuccess(feedbackElement, message) {
    feedbackElement.textContent = message;
    feedbackElement.className = 'feedback success';

    // Play success sound effect (if you add audio)
    // new Audio('success.mp3').play();
}

function showError(feedbackElement, message) {
    feedbackElement.textContent = message;
    feedbackElement.className = 'feedback error';

    // Add shake effect
    feedbackElement.style.animation = 'shake 0.5s';
    setTimeout(() => {
        feedbackElement.style.animation = '';
    }, 500);
}

function showPodMessage(message, isWarning = false, isPermanent = false) {
    const podDisplay = document.getElementById('pod-support');
    const podMessage = document.getElementById('pod-message');

    podMessage.textContent = message;
    podDisplay.classList.add('active');

    if (isWarning) {
        podDisplay.style.borderColor = '#a85858';
    } else {
        podDisplay.style.borderColor = '#bfa888';
    }

    if (!isPermanent) {
        setTimeout(() => {
            podDisplay.classList.remove('active');
        }, 5000);
    }
}

function updateSystemStatus(status) {
    const statusElement = document.getElementById('status');
    statusElement.textContent = status;

    if (status === 'OPERATIONAL') {
        statusElement.classList.add('operational');
    }
}

function gameOver() {
    clearInterval(timerInterval);

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <div class="terminal-box">
            <div class="terminal-header">[ SYSTEM FAILURE ]</div>
            <div class="terminal-content center">
                <h2 class="glitch" data-text="MEMORY LOST">MEMORY LOST</h2>
                <br>
                <p class="type-effect">Time expired. Memory banks corrupted beyond recovery.</p>
                <p class="type-effect delay-1">YoRHa Unit NO.9 has ceased to function.</p>
                <br>
                <div class="quote-box">
                    <p class="quote-text">"Everything that lives is designed to end."</p>
                </div>
                <br>
                <button onclick="location.reload()" class="yorha-button">RETRY PROTOCOL</button>
            </div>
        </div>
    `;

    showPodMessage('Pod 042: "...I am sorry."', true, true);
}

// Add shake animation for errors
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Easter Egg: Konami Code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        showPodMessage('Pod 042: "Secret code detected. 2B: \'Emotions are prohibited.\' ...But thank you."', false, true);
        document.body.style.filter = 'hue-rotate(180deg)';
        setTimeout(() => {
            document.body.style.filter = '';
        }, 3000);
    }
});

// Auto-save progress (optional - stores in localStorage)
function saveProgress() {
    const progress = {
        currentModule,
        moduleCompletionTimes,
        elapsedTime: Date.now() - startTime
    };
    localStorage.setItem('yorha_progress', JSON.stringify(progress));
}

// Log game start for analytics (optional)
console.log('%c[YoRHa System] Memory Recovery Protocol Initiated', 'color: #bfa888; font-size: 14px; font-weight: bold;');
console.log('%cGlory to mankind.', 'color: #8b7e74; font-style: italic;');

