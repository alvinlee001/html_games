// Player Game Logic
let playerState = {
    lives: 3,
    score: 0,
    currentGame: 0,
    status: 'waiting'
};

// Initialize - wait for gameUtils to be ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Player view loaded');

    // Wait for gameUtils to be available
    const initializePlayer = () => {
        if (!window.gameUtils) {
            console.log('Waiting for gameUtils...');
            setTimeout(initializePlayer, 50);
            return;
        }

        const { socket, playerName, playerId, sessionId } = window.gameUtils;

        if (!socket || !socket.connected) {
            console.log('Socket not ready, waiting...');
            setTimeout(initializePlayer, 50);
            return;
        }

        // Check if player is registered
        if (!playerName || !playerId) {
            console.log('No player data found, redirecting to register');
            window.location.href = '/register';
            return;
        }

        console.log('Player initialized:', playerName, 'Socket:', socket.id);

        // Re-identify this player to the server (important!)
        socket.emit('player:identify', {
            playerId: playerId,
            playerName: playerName,
            sessionId: sessionId
        });

        // Display player name
        const nameDisplay = document.getElementById('playerNameDisplay');
        const nameHeader = document.getElementById('playerNameHeader');

        if (nameDisplay) nameDisplay.textContent = playerName;
        if (nameHeader) nameHeader.textContent = playerName;

        setupSocketListeners(socket);
    };

    initializePlayer();
});

function setupSocketListeners(socket) {
    console.log('Setting up socket listeners');

    // Game state updates
    socket.on('game:state', (state) => {
        console.log('Game state update:', state);
        const playerCountEl = document.getElementById('playerCount');
        if (playerCountEl) {
            playerCountEl.textContent = state.playerCount;
        }

        if (state.phase !== 'lobby' && document.getElementById('lobby-screen').classList.contains('active')) {
            showScreen('game-screen');
        }
    });

    // Game start
    socket.on('game:start', (data) => {
        console.log('Game starting:', data);
        const { showScreen, showNotification } = window.gameUtils;

        playerState.currentGame = data.game;
        const gameNumberEl = document.getElementById('gameNumber');
        if (gameNumberEl) gameNumberEl.textContent = data.game;

        loadGame(data.game);
        showNotification(`Game ${data.game} starting!`, 'success');
    });

    // Elimination
    socket.on('player:eliminated', (data) => {
        console.log('Player eliminated:', data);
        const { showScreen } = window.gameUtils;

        const reasonEl = document.getElementById('eliminationReason');
        const gamesEl = document.getElementById('gamesCompleted');
        const scoreEl = document.getElementById('finalScore');

        if (reasonEl) reasonEl.textContent = data.reason;
        if (gamesEl) gamesEl.textContent = playerState.currentGame;
        if (scoreEl) scoreEl.textContent = playerState.score;

        showScreen('eliminated-screen');
    });

    // Lives updated
    socket.on('lives:updated', (data) => {
        console.log('Lives updated:', data);
        playerState.lives = data.lives;
        updateLivesDisplay();

        const { showNotification } = window.gameUtils;
        showNotification(`💔 You lost a life! Lives remaining: ${data.lives}`, 'error');
    });

    // Game-specific events
    socket.on('game1:update', updateGame1);
    socket.on('game2:update', updateGame2);
    // ... more game handlers
}

function updateLivesDisplay() {
    const hearts = '♥'.repeat(playerState.lives) + '♡'.repeat(3 - playerState.lives);
    document.getElementById('livesDisplay').textContent = hearts;
    document.getElementById('livesHeader').textContent = hearts;
}

function loadGame(gameNumber) {
    const gameContent = document.getElementById('game-content');

    switch(gameNumber) {
        case 1:
            loadRedLightGreenLight(gameContent);
            break;
        case 2:
            loadTugOfWar(gameContent);
            break;
        case 3:
            loadHoneycomb(gameContent);
            break;
        case 4:
            loadGlassBridge(gameContent);
            break;
        case 5:
            loadMarbles(gameContent);
            break;
        case 6:
            loadFinalChampionship(gameContent);
            break;
    }
}

// Game 1: Red Light, Green Light
let game1State = {
    isGreen: true,
    violations: 0,
    progress: 0,
    isGameActive: false
};

function loadRedLightGreenLight(container) {
    // Reset game state
    game1State = {
        isGreen: true,
        violations: 0,
        progress: 0,
        isGameActive: true
    };

    container.innerHTML = `
        <h2 class="game-title">RED LIGHT, GREEN LIGHT</h2>
        <p class="game-description">Click to move forward when the light is GREEN!</p>
        <p class="game-warning" style="color: #ef4444; font-weight: 700;">⚠️ Moving on RED = Violation! 3 violations = LOSE 1 LIFE</p>
        
        <div class="game-area">
            <div class="light-status" id="lightStatus">
                <div class="light green" style="font-size: 3rem; padding: 2rem; background: rgba(16, 185, 129, 0.2); border-radius: 15px; margin: 1rem 0;">
                    🟢 GREEN LIGHT
                </div>
            </div>
            
            <div class="violations-display" style="margin: 1rem 0; font-size: 1.2rem;">
                <span style="color: #ef4444;">⚠️ Violations: <strong><span id="violationsCount">0</span>/3</strong></span>
            </div>
            
            <div class="progress-bar">
                <div class="progress-fill" id="progressFill" style="width: 0%"></div>
            </div>
            <p class="progress-text">Progress: <span id="progressText">0</span>%</p>
            
            <div class="game-action">
                <button class="btn-game" id="moveBtn" onclick="moveForward()">
                    MOVE FORWARD
                </button>
            </div>
        </div>
    `;

    // Light changing logic
    setInterval(() => {
        if (!game1State.isGameActive) return;

        game1State.isGreen = !game1State.isGreen;
        const lightEl = document.getElementById('lightStatus');

        if (lightEl) {
            if (game1State.isGreen) {
                lightEl.innerHTML = `
                    <div class="light green" style="font-size: 3rem; padding: 2rem; background: rgba(16, 185, 129, 0.2); border-radius: 15px; margin: 1rem 0;">
                        🟢 GREEN LIGHT
                    </div>
                `;
            } else {
                lightEl.innerHTML = `
                    <div class="light red" style="font-size: 3rem; padding: 2rem; background: rgba(239, 68, 68, 0.2); border-radius: 15px; margin: 1rem 0; animation: pulse 0.5s;">
                        🔴 RED LIGHT
                    </div>
                `;
            }
        }
    }, 2000);
}

let playerProgress = 0;
function moveForward() {
    if (!game1State.isGameActive) return;

    const { socket, showNotification } = window.gameUtils;

    // Check if moving on red light
    if (!game1State.isGreen) {
        game1State.violations++;
        const violationsEl = document.getElementById('violationsCount');
        if (violationsEl) violationsEl.textContent = game1State.violations;

        showNotification('❌ VIOLATION! Moved on RED LIGHT!', 'error');

        // Flash the button red
        const moveBtn = document.getElementById('moveBtn');
        if (moveBtn) {
            moveBtn.style.background = '#ef4444';
            setTimeout(() => {
                moveBtn.style.background = '';
            }, 500);
        }

        // Check if 3 violations
        if (game1State.violations >= 3) {
            game1State.isGameActive = false;
            showNotification('💀 3 VIOLATIONS! You lose 1 life!', 'error');

            // Tell server player violated and loses a life
            socket.emit('game1:violation', { violations: 3 });

            const moveBtn = document.getElementById('moveBtn');
            if (moveBtn) {
                moveBtn.disabled = true;
                moveBtn.textContent = 'ELIMINATED FROM GAME 1';
            }
            return;
        }

        // Don't allow movement on red
        return;
    }

    // Only move forward on green
    playerProgress += 10;
    game1State.progress = playerProgress;

    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');

    if (progressFill) progressFill.style.width = playerProgress + '%';
    if (progressText) progressText.textContent = playerProgress;

    socket.emit('game1:move', { progress: 10 });

    if (playerProgress >= 100) {
        game1State.isGameActive = false;
        showNotification('✓ You finished!', 'success');
        const moveBtn = document.getElementById('moveBtn');
        if (moveBtn) {
            moveBtn.disabled = true;
            moveBtn.textContent = 'COMPLETED!';
        }
    }
}

// Game 2: Tug of War
function loadTugOfWar(container) {
    container.innerHTML = `
        <h2 class="game-title">TUG OF WAR</h2>
        <p class="game-description">Click rapidly to pull your team to victory!</p>
        
        <div class="game-area">
            <div class="team-indicator">
                <p>Your Team: <span class="team-badge" id="yourTeam">Loading...</span></p>
            </div>
            
            <div class="tug-meter">
                <div class="meter-bar">
                    <div class="meter-fill" id="tugMeter" style="width: 50%"></div>
                </div>
                <div class="meter-labels">
                    <span>Team A</span>
                    <span>|</span>
                    <span>Team B</span>
                </div>
            </div>
            
            <div class="game-action">
                <button class="btn-game" id="pullBtn" onclick="pullRope()">
                    PULL!
                </button>
            </div>
        </div>
    `;
}

function pullRope() {
    const { socket } = window.gameUtils;
    socket.emit('game2:pull');
}

function updateGame2(data) {
    const meter = document.getElementById('tugMeter');
    if (meter) {
        meter.style.width = data.teamA + '%';
    }
}

// Placeholders for other games
function loadHoneycomb(container) {
    container.innerHTML = `
        <h2 class="game-title">HONEYCOMB PAIRS</h2>
        <p class="game-description">Work with your partner to trace the shape!</p>
        <div class="game-action">
            <p>Waiting for partner assignment...</p>
        </div>
    `;
}

function loadGlassBridge(container) {
    container.innerHTML = `
        <h2 class="game-title">GLASS BRIDGE</h2>
        <p class="game-description">Choose your crossing order!</p>
        <div class="game-action">
            <p>Select your position...</p>
        </div>
    `;
}

function loadMarbles(container) {
    container.innerHTML = `
        <h2 class="game-title">MARBLES CHALLENGE</h2>
        <p class="game-description">Score points in this skill challenge!</p>
        <div class="game-action">
            <p>Game starting soon...</p>
        </div>
    `;
}

function updateGame1(data) {
    // Server confirms move
    console.log('Game 1 update:', data);
}

function updateGame2(data) {
    const meter = document.getElementById('tugMeter');
    if (meter) {
        meter.style.width = data.teamA + '%';
    }
}

// Make functions globally available
window.moveForward = moveForward;
window.pullRope = pullRope;
window.traceHoneycomb = traceHoneycomb;
window.chooseGlass = chooseGlass;
window.clickMarble = clickMarble;
window.clickFinal = clickFinal;

