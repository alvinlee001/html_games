// Mission: Impossible - Protocol Breach - Game Logic

let timerInterval;
let startTime;

// Protocol Answers
const ANSWERS = {
    protocol1: 'your mission should you choose to accept it',
    protocol2: '26', // 7+2+9+5+3
    protocol3: 'A', // RED (cycle restarts)
    protocol4: '240', // (30*7) - 1996 + 2026 = 210 - 1996 + 2026 = 240
    protocol5: 'YES' // Y-E-S from highlighted letters
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const acceptButton = document.getElementById('accept-button');
    if (acceptButton) {
        acceptButton.addEventListener('click', acceptMission);
    }

    // Enter key support
    document.querySelectorAll('.imf-input').forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const protocolNum = input.id.match(/\d+/)[0];
                window[`checkProtocol${protocolNum}`]();
            }
        });
    });
});

// Accept Mission
function acceptMission() {
    startTime = Date.now();
    hideScreen('briefing');
    showScreen('protocol-1');
    updateStatus('IN PROGRESS');
    startTimer();
    showAlert('Protocol 1 activated. Voice recognition required.');
}

// Timer
function startTimer() {
    const timerDisplay = document.getElementById('timer');
    let totalSeconds = 60 * 60; // 60 minutes

    timerInterval = setInterval(() => {
        totalSeconds--;

        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            missionFailed();
            return;
        }

        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        timerDisplay.textContent =
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

        // Warnings
        if (totalSeconds === 300) {
            showAlert('⚠️ WARNING: 5 minutes remaining!');
        }

        if (totalSeconds === 60) {
            showAlert('🚨 CRITICAL: 60 seconds to self-destruct!');
            timerDisplay.classList.add('critical');
        }
    }, 1000);
}

function getElapsedTime() {
    const elapsed = Date.now() - startTime;
    const minutes = Math.floor(elapsed / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Protocol Check Functions
function checkProtocol1() {
    const input = document.getElementById('protocol-1-input');
    const feedback = document.getElementById('protocol-1-feedback');
    const answer = input.value.trim().toLowerCase();

    if (answer === ANSWERS.protocol1) {
        showSuccess(feedback, '✓ VOICE AUTHENTICATED. Proceeding to Protocol 2.');
        showAlert('Protocol 1 complete. Biometric scanner next.');
        setTimeout(() => {
            hideScreen('protocol-1');
            showScreen('protocol-2');
        }, 1500);
    } else {
        showError(feedback, '✗ AUTHENTICATION FAILED. Incorrect passphrase.');
        showAlert('Voice recognition failed. Try again.');
    }
}

function checkProtocol2() {
    const input = document.getElementById('protocol-2-input');
    const feedback = document.getElementById('protocol-2-feedback');
    const answer = input.value.trim();

    if (answer === ANSWERS.protocol2) {
        showSuccess(feedback, '✓ BIOMETRIC MATCH. Access granted.');
        showAlert('Protocol 2 complete. Retinal scanner activated.');
        setTimeout(() => {
            hideScreen('protocol-2');
            showScreen('protocol-3');
        }, 1500);
    } else {
        showError(feedback, '✗ BIOMETRIC MISMATCH. Check your calculation.');
        showAlert('Sum incorrect. Remember: 7+2+9+5+3');
    }
}

function checkProtocol3() {
    const input = document.getElementById('protocol-3-input');
    const feedback = document.getElementById('protocol-3-feedback');
    const answer = input.value.trim().toUpperCase();

    if (answer === ANSWERS.protocol3 || answer === 'RED') {
        showSuccess(feedback, '✓ PATTERN RECOGNIZED. Retinal lock bypassed.');
        showAlert('Protocol 3 complete. Vault access initiated.');
        setTimeout(() => {
            hideScreen('protocol-3');
            showScreen('protocol-4');
        }, 1500);
    } else {
        showError(feedback, '✗ PATTERN ERROR. The sequence cycles back to the beginning.');
        showAlert('Think about repeating cycles. What comes after the last item?');
    }
}

function checkProtocol4() {
    const input = document.getElementById('protocol-4-input');
    const feedback = document.getElementById('protocol-4-feedback');
    const answer = input.value.trim();

    if (answer === ANSWERS.protocol4) {
        showSuccess(feedback, '✓ VAULT CODE ACCEPTED. Final protocol initiated.');
        showAlert('⚠️ SELF-DESTRUCT ACTIVATED! Enter abort code immediately!');
        setTimeout(() => {
            hideScreen('protocol-4');
            showScreen('protocol-5');
        }, 1500);
    } else {
        showError(feedback, '✗ INVALID CODE. Recalculate: (30×7) - 1996 + 2026');
        showAlert('Calculation error. Follow the formula step by step.');
    }
}

function checkProtocol5() {
    const input = document.getElementById('protocol-5-input');
    const feedback = document.getElementById('protocol-5-feedback');
    const answer = input.value.trim().toUpperCase();

    if (answer === ANSWERS.protocol5) {
        showSuccess(feedback, '✓ ABORT CODE ACCEPTED. Self-destruct sequence aborted!');
        showAlert('🎉 ALL PROTOCOLS COMPLETE! Mission Success!');
        setTimeout(() => {
            missionComplete();
        }, 1500);
    } else {
        showError(feedback, '✗ INVALID ABORT CODE. Read the highlighted letters: Y-E-S');
        showAlert('Look at the highlighted letters in the quotes!');
    }
}

// Mission Complete
function missionComplete() {
    clearInterval(timerInterval);
    hideScreen('protocol-5');
    showScreen('complete');
    updateStatus('SUCCESS');

    const completionTime = document.getElementById('completion-time');
    completionTime.textContent = getElapsedTime();

    document.getElementById('timer').style.color = 'var(--success)';
    showAlert('Mission accomplished! All data secured.', true);
}

// Mission Failed
function missionFailed() {
    clearInterval(timerInterval);
    updateStatus('FAILED');

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <div class="mission-card">
            <div class="card-header">
                <h2>MISSION FAILED</h2>
            </div>
            <div class="card-content">
                <div class="message-tape">
                    <div class="tape-icon">💥</div>
                    <div class="tape-text">
                        <p class="voice-text">"The facility has self-destructed."</p>
                        <p>"The classified data has been lost. The mission is a failure."</p>
                        <p class="emphasis">"Time ran out. All agents are presumed lost."</p>
                    </div>
                </div>
                <div class="stats">
                    <p>Mission Status: <span style="color: var(--error)">FAILED</span></p>
                    <p>Cause: Time Limit Exceeded</p>
                    <p>Protocols Completed: ${getCurrentProtocol()}/5</p>
                </div>
                <button onclick="location.reload()" class="imf-button">RETRY MISSION</button>
            </div>
        </div>
    `;

    showAlert('💀 Mission failed. Self-destruct complete.', true);
}

// Helper Functions
function showScreen(screenId) {
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.add('active');
        screen.classList.remove('hidden');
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
}

function showError(feedbackElement, message) {
    feedbackElement.textContent = message;
    feedbackElement.className = 'feedback error';

    feedbackElement.style.animation = 'shake 0.5s';
    setTimeout(() => {
        feedbackElement.style.animation = '';
    }, 500);
}

function showAlert(message, permanent = false) {
    const alertBox = document.getElementById('alert-box');
    const alertMessage = document.getElementById('alert-message');

    alertMessage.textContent = message;
    alertBox.classList.add('active');

    if (!permanent) {
        setTimeout(() => {
            alertBox.classList.remove('active');
        }, 5000);
    }
}

function updateStatus(status) {
    const statusElement = document.getElementById('status');
    statusElement.textContent = status;

    if (status === 'SUCCESS') {
        statusElement.style.color = 'var(--success)';
    } else if (status === 'FAILED') {
        statusElement.style.color = 'var(--error)';
    }
}

function getCurrentProtocol() {
    const screens = ['protocol-1', 'protocol-2', 'protocol-3', 'protocol-4', 'protocol-5'];
    for (let i = screens.length - 1; i >= 0; i--) {
        const screen = document.getElementById(screens[i]);
        if (screen && screen.classList.contains('hidden')) {
            continue;
        }
        return i + 1;
    }
    return 0;
}

// Shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Easter Egg: Type "ethan" for easter egg
let keyBuffer = [];
document.addEventListener('keydown', (e) => {
    keyBuffer.push(e.key.toLowerCase());
    keyBuffer = keyBuffer.slice(-5);

    if (keyBuffer.join('') === 'ethan') {
        showAlert('🎬 "This message will self-destruct in 5 seconds..." - Every Mission: Impossible', true);
        document.body.style.animation = 'missionFlash 2s';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 2000);
    }
});

const flashStyle = document.createElement('style');
flashStyle.textContent = `
    @keyframes missionFlash {
        0%, 100% { filter: brightness(1); }
        25%, 75% { filter: brightness(1.5) hue-rotate(20deg); }
        50% { filter: brightness(0.8) hue-rotate(-20deg); }
    }
`;
document.head.appendChild(flashStyle);

// Console message
console.log('%cIMF: IMPOSSIBLE MISSIONS FORCE', 'color: #c41e3a; font-size: 18px; font-weight: bold;');
console.log('%cYour mission, should you choose to accept it...', 'color: #ffd700; font-style: italic;');
console.log('%cGood luck.', 'color: #b0b0b0;');

