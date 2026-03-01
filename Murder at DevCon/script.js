// MURDER AT DEVCON 2026 - Main Game Logic

let gameState = {
    timeRemaining: 3600, // 60 minutes in seconds
    cluesFound: [],
    currentRoom: 'suite',
    evidenceCollected: [],
    suspectInterviewed: [],
    timerInterval: null,
    gameStarted: false,
    gameEnded: false
};

// Initialize game
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
});

function setupEventListeners() {
    // Start button
    document.getElementById('start-investigation')?.addEventListener('click', startGame);

    // Navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const room = e.currentTarget.dataset.room;
            if (room === 'suspects') {
                showSuspectsView();
            } else {
                navigateToRoom(room);
            }
        });
    });

    // Action buttons
    document.getElementById('view-evidence')?.addEventListener('click', showEvidenceBoard);
    document.getElementById('make-accusation')?.addEventListener('click', showAccusationModal);

    // Close modals
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal').classList.remove('active');
        });
    });

    // Accusation form
    const selects = ['killer-select', 'weapon-select', 'motive-select'];
    selects.forEach(id => {
        document.getElementById(id)?.addEventListener('change', validateAccusationForm);
    });

    document.getElementById('submit-accusation')?.addEventListener('click', submitAccusation);
}

function startGame() {
    gameState.gameStarted = true;
    document.getElementById('intro-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');

    startTimer();
    navigateToRoom('suite');
}

function startTimer() {
    gameState.timerInterval = setInterval(() => {
        gameState.timeRemaining--;
        updateTimerDisplay();

        if (gameState.timeRemaining <= 0) {
            endGame(false, 'Time\'s up! The killer escaped.');
        }

        // Warning at 10 minutes
        if (gameState.timeRemaining === 600) {
            showAlert('⚠️ 10 minutes remaining!', 'warning');
        }

        // Critical at 5 minutes
        if (gameState.timeRemaining === 300) {
            showAlert('🚨 Only 5 minutes left! Make your accusation!', 'critical');
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(gameState.timeRemaining / 60);
    const seconds = gameState.timeRemaining % 60;
    const timerEl = document.getElementById('timer');
    timerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    if (gameState.timeRemaining <= 300) {
        timerEl.classList.add('critical');
    }
}

function navigateToRoom(roomId) {
    gameState.currentRoom = roomId;

    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.room === roomId) {
            btn.classList.add('active');
        }
    });

    // Display room
    displayRoom(roomId);
}

function displayRoom(roomId) {
    const room = ROOMS[roomId];
    const roomContent = document.getElementById('room-content');

    roomContent.innerHTML = `
        <div class="room-header">
            <h2>${room.name}</h2>
            <p class="room-description">${room.description}</p>
        </div>
        <div class="clues-grid">
            ${room.clues.map(clue => createClueCard(clue, roomId)).join('')}
        </div>
    `;

    // Add click handlers
    document.querySelectorAll('.clue-card').forEach(card => {
        card.addEventListener('click', () => {
            const clueId = card.dataset.clueId;
            const roomId = card.dataset.roomId;
            examineClue(clueId, roomId);
        });
    });
}

function createClueCard(clue, roomId) {
    const isFound = gameState.cluesFound.includes(clue.id);
    const importanceClass = clue.importance || 'low';

    return `
        <div class="clue-card ${isFound ? 'found' : ''} importance-${importanceClass}" 
             data-clue-id="${clue.id}" 
             data-room-id="${roomId}">
            <div class="clue-icon">${clue.icon}</div>
            <div class="clue-info">
                <h4>${clue.name}</h4>
                <p class="clue-position">${clue.position}</p>
                <p class="clue-preview">${clue.description}</p>
                ${isFound ? '<span class="found-badge">✓ Examined</span>' : '<span class="examine-badge">🔍 Examine</span>'}
            </div>
        </div>
    `;
}

function examineClue(clueId, roomId) {
    const room = ROOMS[roomId];
    const clue = room.clues.find(c => c.id === clueId);

    if (!clue) return;

    // Mark as found
    if (!gameState.cluesFound.includes(clueId)) {
        gameState.cluesFound.push(clueId);
        gameState.evidenceCollected.push(clue);
        updateClueCounter();
        updateRoomBadge(roomId);
        updateEvidencePanel();
    }

    // Show detail modal
    showClueDetail(clue);

    // Refresh room display
    displayRoom(roomId);
}

function showClueDetail(clue) {
    const modal = document.getElementById('clue-modal');
    const content = document.getElementById('clue-detail-content');

    const connectsSuspects = clue.connects.map(suspectId => {
        const suspect = SUSPECTS[suspectId];
        return suspect ? `<span class="suspect-tag">${suspect.name}</span>` : '';
    }).join('');

    content.innerHTML = `
        <div class="clue-detail">
            <div class="clue-header-detail">
                <span class="clue-icon-large">${clue.icon}</span>
                <div>
                    <h3>${clue.name}</h3>
                    <p class="importance-tag importance-${clue.importance}">${clue.importance?.toUpperCase() || 'EVIDENCE'}</p>
                </div>
            </div>
            <div class="clue-body">
                <h4>Initial Observation:</h4>
                <p>${clue.description}</p>
                <h4>Detailed Analysis:</h4>
                <p>${clue.details}</p>
                ${connectsSuspects ? `
                    <h4>Potentially Relates To:</h4>
                    <div class="suspect-connections">${connectsSuspects}</div>
                ` : ''}
            </div>
            <button class="primary-button" onclick="document.getElementById('clue-modal').classList.remove('active')">Close</button>
        </div>
    `;

    modal.classList.add('active');
}

function showSuspectsView() {
    const roomContent = document.getElementById('room-content');

    // Update nav
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('[data-room="suspects"]').classList.add('active');

    roomContent.innerHTML = `
        <div class="room-header">
            <h2>👥 Suspect Interviews</h2>
            <p class="room-description">Review suspect profiles and interview them about their whereabouts.</p>
        </div>
        <div class="suspects-view">
            ${Object.values(SUSPECTS).map(suspect => createSuspectCard(suspect)).join('')}
        </div>
    `;

    // Add interview handlers
    document.querySelectorAll('.interview-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const suspectId = e.target.dataset.suspectId;
            interviewSuspect(suspectId);
        });
    });
}

function createSuspectCard(suspect) {
    const isInterviewed = gameState.suspectInterviewed.includes(suspect.id);

    // Count clues related to this suspect
    const relatedClues = gameState.cluesFound.filter(clueId => {
        return Object.values(ROOMS).some(room =>
            room.clues.some(c => c.id === clueId && c.connects.includes(suspect.id))
        );
    }).length;

    return `
        <div class="suspect-card ${isInterviewed ? 'interviewed' : ''}">
            <div class="suspect-header">
                <span class="suspect-avatar">${suspect.image}</span>
                <div>
                    <h3>${suspect.name}</h3>
                    <p class="suspect-role">${suspect.role}</p>
                    <p class="suspect-age">Age: ${suspect.age}</p>
                </div>
            </div>
            <div class="suspect-body">
                <div class="info-section">
                    <strong>Motive:</strong>
                    <p>${suspect.motive}</p>
                </div>
                <div class="info-section">
                    <strong>Alibi:</strong>
                    <p>${suspect.alibi}</p>
                </div>
                <div class="info-section">
                    <strong>Suspicious Factors:</strong>
                    <ul>
                        ${suspect.suspiciousFactors.map(factor => `<li>${factor}</li>`).join('')}
                    </ul>
                </div>
                <div class="evidence-count">
                    🔍 Related Evidence: <strong>${relatedClues}</strong> clues found
                </div>
            </div>
            <button class="interview-btn ${isInterviewed ? 'secondary' : 'primary'}-button" data-suspect-id="${suspect.id}">
                ${isInterviewed ? '✓ Interview Again' : 'Conduct Interview'}
            </button>
        </div>
    `;
}

function interviewSuspect(suspectId) {
    const suspect = SUSPECTS[suspectId];
    if (!suspect) return;

    if (!gameState.suspectInterviewed.includes(suspectId)) {
        gameState.suspectInterviewed.push(suspectId);
        updateClueCounter();
    }

    // Show interview modal
    const modal = document.getElementById('clue-modal');
    const content = document.getElementById('clue-detail-content');

    content.innerHTML = `
        <div class="interview-detail">
            <div class="interview-header">
                <span class="suspect-avatar-large">${suspect.image}</span>
                <div>
                    <h2>${suspect.name}</h2>
                    <p class="suspect-role">${suspect.role}</p>
                </div>
            </div>
            <div class="interview-body">
                <div class="interview-section">
                    <h4>📋 Background:</h4>
                    <p>${suspect.background}</p>
                </div>
                <div class="interview-section">
                    <h4>💬 Their Statement:</h4>
                    <p><em>"${suspect.alibi}"</em></p>
                    <p class="personality-note"><strong>Demeanor:</strong> ${suspect.personality}</p>
                </div>
                <div class="interview-section">
                    <h4>🎯 Motive:</h4>
                    <p>${suspect.motive}</p>
                </div>
                <div class="interview-section">
                    <h4>⚠️ Red Flags:</h4>
                    <ul>
                        ${suspect.suspiciousFactors.map(factor => `<li>${factor}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <button class="primary-button" onclick="document.getElementById('clue-modal').classList.remove('active')">End Interview</button>
        </div>
    `;

    modal.classList.add('active');
}

function showEvidenceBoard() {
    const modal = document.getElementById('evidence-board-modal');

    // Populate suspects grid
    const suspectsGrid = document.getElementById('suspects-grid');
    suspectsGrid.innerHTML = Object.values(SUSPECTS).map(suspect => {
        const relatedClues = gameState.cluesFound.filter(clueId => {
            return Object.values(ROOMS).some(room =>
                room.clues.some(c => c.id === clueId && c.connects.includes(suspect.id))
            );
        }).length;

        return `
            <div class="suspect-mini-card">
                <span class="avatar">${suspect.image}</span>
                <h4>${suspect.name.split(' ')[0]}</h4>
                <p class="mini-role">${suspect.role.split(' ')[0]}</p>
                <span class="evidence-badge">${relatedClues} clues</span>
            </div>
        `;
    }).join('');

    // Populate timeline
    const timelineView = document.getElementById('timeline-view');
    timelineView.innerHTML = TIMELINE.filter(event => {
        // Only show events related to found clues or interviewed suspects
        return event.critical || gameState.suspectInterviewed.length > 3;
    }).map(event => `
        <div class="timeline-item ${event.critical ? 'critical' : ''}">
            <span class="time">${event.time}</span>
            <span class="event">${event.event}</span>
            ${event.person ? `<span class="person">${event.person}</span>` : ''}
        </div>
    `).join('');

    // Populate key evidence
    const keyEvidence = document.getElementById('key-evidence');
    const criticalClues = gameState.evidenceCollected.filter(c => c.importance === 'critical');
    keyEvidence.innerHTML = criticalClues.map(clue => `
        <div class="key-evidence-item">
            <span class="icon">${clue.icon}</span>
            <h4>${clue.name}</h4>
            <p>${clue.description}</p>
        </div>
    `).join('') || '<p class="empty-state">Find critical evidence to display here.</p>';

    modal.classList.add('active');
}

function showAccusationModal() {
    if (gameState.cluesFound.length < 10) {
        showAlert('⚠️ You should collect more evidence before making an accusation! (At least 10 clues recommended)', 'warning');
        return;
    }

    document.getElementById('accusation-modal').classList.add('active');
}

function validateAccusationForm() {
    const killer = document.getElementById('killer-select').value;
    const weapon = document.getElementById('weapon-select').value;
    const motive = document.getElementById('motive-select').value;

    const submitBtn = document.getElementById('submit-accusation');
    submitBtn.disabled = !(killer && weapon && motive);
}

function submitAccusation() {
    const killer = document.getElementById('killer-select').value;
    const weapon = document.getElementById('weapon-select').value;
    const motive = document.getElementById('motive-select').value;

    clearInterval(gameState.timerInterval);
    gameState.gameEnded = true;

    const isCorrect = killer === SOLUTION.killer &&
                      weapon === SOLUTION.weapon &&
                      motive === SOLUTION.motive;

    document.getElementById('accusation-modal').classList.remove('active');

    if (isCorrect) {
        endGame(true, 'Perfect deduction!');
    } else {
        endGame(false, 'Incorrect accusation. The real killer escaped!');
    }
}

function endGame(success, message) {
    clearInterval(gameState.timerInterval);
    gameState.gameEnded = true;

    const modal = document.getElementById('result-modal');
    const content = document.getElementById('result-content');

    const timeUsed = 3600 - gameState.timeRemaining;
    const minutes = Math.floor(timeUsed / 60);
    const seconds = timeUsed % 60;

    if (success) {
        content.innerHTML = `
            <div class="result-success">
                <h2>🎉 CASE SOLVED!</h2>
                <p class="result-message">${message}</p>
                <div class="solution-reveal">
                    <h3>THE TRUTH:</h3>
                    <p><strong>Killer:</strong> ${SUSPECTS[SOLUTION.killer].name}</p>
                    <p><strong>Method:</strong> ${SOLUTION.weapon}</p>
                    <p><strong>Motive:</strong> ${SOLUTION.motive}</p>
                    <br>
                    <h4>How It Happened:</h4>
                    <p>${SOLUTION.explanation}</p>
                </div>
                <div class="stats">
                    <p>⏱️ Time Used: ${minutes}:${seconds.toString().padStart(2, '0')}</p>
                    <p>🔍 Clues Found: ${gameState.cluesFound.length}/22</p>
                    <p>👥 Suspects Interviewed: ${gameState.suspectInterviewed.length}/6</p>
                </div>
                <button class="primary-button" onclick="location.reload()">Play Again</button>
            </div>
        `;
    } else {
        content.innerHTML = `
            <div class="result-failure">
                <h2>❌ CASE UNSOLVED</h2>
                <p class="result-message">${message}</p>
                <div class="solution-reveal">
                    <h3>THE TRUTH WAS:</h3>
                    <p><strong>Killer:</strong> ${SUSPECTS[SOLUTION.killer].name}</p>
                    <p><strong>Method:</strong> ${SOLUTION.weapon}</p>
                    <p><strong>Motive:</strong> ${SOLUTION.motive}</p>
                    <br>
                    <h4>What Really Happened:</h4>
                    <p>${SOLUTION.explanation}</p>
                </div>
                <div class="stats">
                    <p>🔍 Clues Found: ${gameState.cluesFound.length}/22</p>
                    <p>👥 Suspects Interviewed: ${gameState.suspectInterviewed.length}/6</p>
                </div>
                <button class="primary-button" onclick="location.reload()">Try Again</button>
            </div>
        `;
    }

    modal.classList.add('active');
}

function updateClueCounter() {
    const total = Object.values(ROOMS).reduce((sum, room) => sum + room.clues.length, 0) + 6; // +6 for suspect interviews
    document.getElementById('clue-counter').textContent = `${gameState.cluesFound.length}/${total}`;
    document.getElementById('evidence-notif').textContent = gameState.cluesFound.length;
}

function updateRoomBadge(roomId) {
    const room = ROOMS[roomId];
    if (!room) return;

    const foundInRoom = room.clues.filter(c => gameState.cluesFound.includes(c.id)).length;
    const badge = document.getElementById(`${roomId}-badge`);
    if (badge) {
        badge.textContent = `${foundInRoom}/${room.clues.length}`;
    }
}

function updateEvidencePanel() {
    const evidenceList = document.getElementById('evidence-list');

    if (gameState.evidenceCollected.length === 0) {
        evidenceList.innerHTML = '<p class="empty-state">No evidence collected yet. Start investigating!</p>';
        return;
    }

    evidenceList.innerHTML = gameState.evidenceCollected.map(clue => `
        <div class="evidence-item importance-${clue.importance}">
            <span class="icon">${clue.icon}</span>
            <div class="evidence-info">
                <h4>${clue.name}</h4>
                <p>${clue.description}</p>
            </div>
        </div>
    `).join('');
}

function showAlert(message, type = 'info') {
    // Create temporary alert
    const alert = document.createElement('div');
    alert.className = `game-alert alert-${type}`;
    alert.textContent = message;
    document.body.appendChild(alert);

    setTimeout(() => alert.classList.add('show'), 100);
    setTimeout(() => {
        alert.classList.remove('show');
        setTimeout(() => alert.remove(), 300);
    }, 4000);
}

