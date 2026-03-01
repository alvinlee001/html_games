// TRIVIA SHOWDOWN - Game Logic

let gameState = {
    mode: 'standard',
    currentQuestion: 0,
    score: 0,
    correctAnswers: 0,
    questions: [],
    answers: [],
    startTime: null,
    questionStartTime: null,
    timeLimit: 0,
    timerInterval: null,
    questionTimer: 15 // seconds per question
};

const MODES = {
    quick: { questions: 10, time: 300 }, // 5 minutes
    standard: { questions: 20, time: 600 }, // 10 minutes
    marathon: { questions: 30, time: 900 } // 15 minutes
};

const POINTS = {
    correct: 100,
    timeBonus: 10, // per second remaining
    streak: 50 // bonus for consecutive correct
};

// Start game
function startGame(mode) {
    gameState.mode = mode;
    gameState.timeLimit = MODES[mode].time;
    gameState.questions = getRandomQuestions(MODES[mode].questions);
    gameState.startTime = Date.now();

    hideScreen('start-screen');
    showScreen('question-screen');

    document.getElementById('total-q').textContent = gameState.questions.length;

    loadQuestion();
    startGameTimer();
}

// Timer
function startGameTimer() {
    let remaining = gameState.timeLimit;

    gameState.timerInterval = setInterval(() => {
        remaining--;
        updateTimerDisplay(remaining);

        if (remaining <= 0) {
            endGame();
        }
    }, 1000);
}

function updateTimerDisplay(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    document.getElementById('timer').textContent = `${minutes}:${secs.toString().padStart(2, '0')}`;

    // Warning colors
    const timerEl = document.getElementById('timer');
    if (seconds <= 30) {
        timerEl.style.color = '#ef4444';
    } else if (seconds <= 60) {
        timerEl.style.color = '#f59e0b';
    }
}

// Load question
function loadQuestion() {
    if (gameState.currentQuestion >= gameState.questions.length) {
        endGame();
        return;
    }

    const q = gameState.questions[gameState.currentQuestion];
    gameState.questionStartTime = Date.now();

    // Update UI
    document.getElementById('current-q').textContent = gameState.currentQuestion + 1;
    document.getElementById('category-display').textContent = q.category;
    document.getElementById('question-text').textContent = q.question;
    document.getElementById('score').textContent = gameState.score;

    // Clear feedback
    document.getElementById('feedback-box').innerHTML = '';
    document.getElementById('feedback-box').className = 'feedback-box';

    // Load answers
    const answersGrid = document.getElementById('answers-grid');
    answersGrid.innerHTML = '';

    q.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.onclick = () => selectAnswer(index);
        answersGrid.appendChild(button);
    });

    // Start question timer countdown
    startQuestionTimer();
}

let questionTimerInterval = null;
function startQuestionTimer() {
    let timeLeft = gameState.questionTimer;

    // Clear any existing timer
    if (questionTimerInterval) {
        clearInterval(questionTimerInterval);
    }

    questionTimerInterval = setInterval(() => {
        timeLeft--;

        if (timeLeft <= 0) {
            clearInterval(questionTimerInterval);
            selectAnswer(-1); // Time's up, wrong answer
        }
    }, 1000);
}

// Select answer
function selectAnswer(index) {
    clearInterval(questionTimerInterval);

    const q = gameState.questions[gameState.currentQuestion];
    const isCorrect = index === q.correct;
    const timeElapsed = (Date.now() - gameState.questionStartTime) / 1000;
    const timeBonus = Math.max(0, Math.floor((gameState.questionTimer - timeElapsed) * POINTS.timeBonus));

    // Disable all buttons
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach(btn => btn.disabled = true);

    // Highlight correct/wrong
    buttons.forEach((btn, i) => {
        if (i === q.correct) {
            btn.classList.add('correct');
        } else if (i === index && !isCorrect) {
            btn.classList.add('wrong');
        }
    });

    // Update score
    if (isCorrect) {
        gameState.score += POINTS.correct + timeBonus;
        gameState.correctAnswers++;
    }

    // Save answer
    gameState.answers.push({
        question: q.question,
        category: q.category,
        yourAnswer: index >= 0 ? q.answers[index] : 'Time\'s up!',
        correctAnswer: q.answers[q.correct],
        isCorrect: isCorrect,
        points: isCorrect ? POINTS.correct + timeBonus : 0,
        timeBonus: timeBonus
    });

    // Show feedback
    showFeedback(isCorrect, q, timeBonus);

    // Next question after delay
    setTimeout(() => {
        gameState.currentQuestion++;
        loadQuestion();
    }, 3000);
}

// Show feedback
function showFeedback(isCorrect, question, timeBonus) {
    const feedbackBox = document.getElementById('feedback-box');
    feedbackBox.className = `feedback-box ${isCorrect ? 'correct' : 'wrong'}`;

    let html = `
        <div class="feedback-icon">${isCorrect ? '✓' : '✗'}</div>
        <div class="feedback-content">
            <h3>${isCorrect ? 'Correct!' : 'Wrong!'}</h3>
            ${!isCorrect ? `<p>The correct answer was: <strong>${question.answers[question.correct]}</strong></p>` : ''}
            ${question.explanation ? `<p class="explanation">${question.explanation}</p>` : ''}
            ${isCorrect && timeBonus > 0 ? `<p class="bonus">+${timeBonus} time bonus!</p>` : ''}
        </div>
    `;

    feedbackBox.innerHTML = html;
}

// End game
function endGame() {
    clearInterval(gameState.timerInterval);
    clearInterval(questionTimerInterval);

    hideScreen('question-screen');
    showScreen('results-screen');

    displayResults();
}

// Display results
function displayResults() {
    const totalQuestions = gameState.questions.length;
    const accuracy = Math.round((gameState.correctAnswers / totalQuestions) * 100);

    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('correct-count').textContent = `${gameState.correctAnswers}/${totalQuestions}`;
    document.getElementById('accuracy').textContent = `${accuracy}%`;

    // Calculate time bonus
    const timeElapsed = (Date.now() - gameState.startTime) / 1000;
    const timeRemaining = Math.max(0, gameState.timeLimit - timeElapsed);
    const totalTimeBonus = gameState.answers.reduce((sum, a) => sum + a.timeBonus, 0);
    document.getElementById('time-bonus').textContent = `+${totalTimeBonus}`;

    // Rank
    const rankDisplay = document.getElementById('rank-display');
    let rank, rankEmoji, rankMessage;

    if (accuracy >= 90) {
        rank = 'Genius';
        rankEmoji = '🏆';
        rankMessage = 'You are a true geek legend!';
    } else if (accuracy >= 75) {
        rank = 'Expert';
        rankEmoji = '🥇';
        rankMessage = 'Impressive knowledge!';
    } else if (accuracy >= 60) {
        rank = 'Scholar';
        rankEmoji = '🥈';
        rankMessage = 'Well done!';
    } else if (accuracy >= 40) {
        rank = 'Student';
        rankEmoji = '🥉';
        rankMessage = 'Not bad!';
    } else {
        rank = 'Novice';
        rankEmoji = '📚';
        rankMessage = 'Keep learning!';
    }

    rankDisplay.innerHTML = `
        <div class="rank-badge">
            <span class="rank-emoji">${rankEmoji}</span>
            <h2>${rank}</h2>
            <p>${rankMessage}</p>
        </div>
    `;

    // Category breakdown
    const categoryStats = {};
    gameState.answers.forEach(a => {
        if (!categoryStats[a.category]) {
            categoryStats[a.category] = { correct: 0, total: 0 };
        }
        categoryStats[a.category].total++;
        if (a.isCorrect) categoryStats[a.category].correct++;
    });

    const categoryStatsEl = document.getElementById('category-stats');
    categoryStatsEl.innerHTML = Object.entries(categoryStats).map(([cat, stats]) => {
        const percentage = Math.round((stats.correct / stats.total) * 100);
        return `
            <div class="category-stat">
                <span class="cat-name">${cat}</span>
                <div class="stat-bar">
                    <div class="stat-fill" style="width: ${percentage}%"></div>
                </div>
                <span class="stat-text">${stats.correct}/${stats.total} (${percentage}%)</span>
            </div>
        `;
    }).join('');
}

// Show answer review
function showAnswerReview() {
    hideScreen('results-screen');
    showScreen('review-screen');

    const reviewList = document.getElementById('review-list');
    reviewList.innerHTML = gameState.answers.map((a, i) => `
        <div class="review-item ${a.isCorrect ? 'correct' : 'wrong'}">
            <div class="review-header">
                <span class="review-number">Q${i + 1}</span>
                <span class="review-category">${a.category}</span>
                <span class="review-result">${a.isCorrect ? '✓ Correct' : '✗ Wrong'}</span>
            </div>
            <div class="review-body">
                <p class="review-question">${a.question}</p>
                <p class="review-your-answer">
                    <strong>Your Answer:</strong> ${a.yourAnswer}
                </p>
                ${!a.isCorrect ? `
                    <p class="review-correct-answer">
                        <strong>Correct Answer:</strong> ${a.correctAnswer}
                    </p>
                ` : ''}
                <p class="review-points">
                    <strong>Points:</strong> ${a.points}${a.timeBonus > 0 ? ` (includes +${a.timeBonus} time bonus)` : ''}
                </p>
            </div>
        </div>
    `).join('');
}

function backToResults() {
    hideScreen('review-screen');
    showScreen('results-screen');
}

// Helper functions
function showScreen(screenId) {
    document.getElementById(screenId).classList.add('active');
}

function hideScreen(screenId) {
    document.getElementById(screenId).classList.remove('active');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🎮 TRIVIA SHOWDOWN', 'color: #10b981; font-size: 20px; font-weight: bold;');
    console.log(`%cLoaded ${QUESTIONS.length} questions across 6 categories!`, 'color: #6366f1;');
});

