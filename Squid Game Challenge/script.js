// SQUID GAME - Main Game Logic

let gameState = {
    currentGameIndex: 0,
    lives: 3,
    prizePool: 0,
    startTime: null,
    timeRemaining: 1800, // 30 minutes total
    timerInterval: null,
    gamesCompleted: 0,
    currentGameTimer: null
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupInvitation();
});

function setupInvitation() {
    document.getElementById('accept-invitation')?.addEventListener('click', () => {
        hideScreen('invitation-screen');
        showScreen('briefing-screen');
    });

    document.getElementById('start-games')?.addEventListener('click', () => {
        startGames();
    });
}

function startGames() {
    gameState.startTime = Date.now();
    hideScreen('briefing-screen');
    showScreen('game-screen');
    startMainTimer();
    loadGame(0);
}

function startMainTimer() {
    gameState.timerInterval = setInterval(() => {
        gameState.timeRemaining--;
        updateTimerDisplay();

        if (gameState.timeRemaining <= 0) {
            endGame(false, 'Time ran out! You have been eliminated.');
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(gameState.timeRemaining / 60);
    const seconds = gameState.timeRemaining % 60;
    const timerEl = document.getElementById('game-timer');
    if (timerEl) {
        timerEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

        if (gameState.timeRemaining <= 60) {
            timerEl.classList.add('critical');
        }
    }
}

function updateLivesDisplay() {
    const hearts = '♥ '.repeat(gameState.lives) + '♡ '.repeat(3 - gameState.lives);
    const livesEl = document.getElementById('lives-display');
    if (livesEl) livesEl.textContent = hearts.trim();
}

function updatePrizeDisplay() {
    const formatted = `₩${(gameState.prizePool / 1000000000).toFixed(1)}B`;
    const prizeEl = document.getElementById('current-prize');
    if (prizeEl) prizeEl.textContent = formatted;

    const poolEl = document.getElementById('prize-pool');
    if (poolEl) poolEl.textContent = formatted;
}

function loadGame(index) {
    if (index >= GAMES.length) {
        endGame(true, 'Congratulations! You survived all games!');
        return;
    }

    const game = GAMES[index];
    gameState.currentGameIndex = index;

    document.getElementById('current-game').textContent = index + 1;

    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `
        <div class="game-intro">
            <h2 class="game-title">${game.name}</h2>
            <p class="game-korean">${game.korean}</p>
            <p class="game-description">${game.description}</p>
            <div class="game-instruction">
                <strong>Instructions:</strong> ${game.instruction}
            </div>
            <div class="game-rewards">
                <p>⏱️ Time Limit: <strong>${game.timeLimit} seconds</strong></p>
                <p>💰 Prize: <strong>₩${(game.prizeAmount / 1000000000).toFixed(1)} Billion</strong></p>
            </div>
            <button id="start-this-game" class="game-btn">Start Game</button>
        </div>
    `;

    document.getElementById('start-this-game').addEventListener('click', () => {
        startSpecificGame(game);
    });
}

function startSpecificGame(game) {
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = game.setup();

    // Initialize game-specific logic
    switch(game.id) {
        case 1: initRedLight(); break;
        case 2: initHoneycomb(); break;
        case 3: initTugOfWar(); break;
        case 4: initMarbles(); break;
        case 5: initGlassBridge(); break;
        case 6: initSquidGame(); break;
    }
}

// GAME 1: Red Light, Green Light
function initRedLight() {
    let progress = 0;
    let violations = 0;
    let isGreen = true;
    let lightInterval;

    const moveBtn = document.getElementById('move-btn');
    const progressFill = document.getElementById('progress-fill');
    const dollStatus = document.getElementById('doll-status');

    function toggleLight() {
        isGreen = !isGreen;
        if (isGreen) {
            dollStatus.textContent = '🟢 GREEN LIGHT';
            dollStatus.style.color = '#10b981';
            moveBtn.disabled = false;
        } else {
            dollStatus.textContent = '🔴 RED LIGHT';
            dollStatus.style.color = '#ef4444';
            moveBtn.disabled = true;
        }
    }

    lightInterval = setInterval(toggleLight, Math.random() * 2000 + 1500);

    moveBtn.addEventListener('click', () => {
        if (!isGreen) {
            violations++;
            document.getElementById('violations').textContent = `Violations: ${violations}/3`;
            if (violations >= 3) {
                clearInterval(lightInterval);
                loseLife('Red Light detected movement!');
            }
        } else {
            progress += 10;
            document.getElementById('progress-percent').textContent = progress;
            progressFill.style.width = `${progress}%`;

            if (progress >= 100) {
                clearInterval(lightInterval);
                winGame();
            }
        }
    });
}

// GAME 2: Honeycomb
function initHoneycomb() {
    let selectedShape = null;
    let mistakes = 0;

    document.querySelectorAll('.shape-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedShape = btn.dataset.shape;
            document.getElementById('shapes-select').classList.add('hidden');
            document.getElementById('tracing-area').classList.remove('hidden');
            setupCanvas(selectedShape);
        });
    });

    function setupCanvas(shape) {
        const canvas = document.getElementById('honeycomb-canvas');
        const ctx = canvas.getContext('2d');

        // Draw honeycomb background
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(0, 0, 400, 400);

        // Draw shape outline
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.beginPath();

        switch(shape) {
            case 'triangle':
                ctx.moveTo(200, 100);
                ctx.lineTo(300, 300);
                ctx.lineTo(100, 300);
                break;
            case 'circle':
                ctx.arc(200, 200, 100, 0, Math.PI * 2);
                break;
            case 'star':
                drawStar(ctx, 200, 200, 5, 100, 50);
                break;
            case 'umbrella':
                ctx.arc(200, 150, 80, Math.PI, 0);
                ctx.lineTo(220, 300);
                ctx.lineTo(180, 300);
                ctx.lineTo(180, 230);
                break;
        }
        ctx.closePath();
        ctx.stroke();

        // Simulate tracing (click to complete)
        let traced = 0;
        canvas.addEventListener('click', (e) => {
            traced += 20;
            if (Math.random() < 0.2) {
                mistakes++;
                document.getElementById('mistakes').textContent = `Mistakes: ${mistakes}/3`;
                if (mistakes >= 3) {
                    loseLife('Honeycomb broke!');
                }
            }

            if (traced >= 100 && mistakes < 3) {
                document.getElementById('check-honeycomb').disabled = false;
            }
        });
    }

    document.getElementById('check-honeycomb').addEventListener('click', () => {
        if (mistakes < 3) {
            winGame();
        }
    });
}

function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
    let rot = Math.PI / 2 * 3;
    let x = cx;
    let y = cy;
    let step = Math.PI / spikes;

    ctx.moveTo(cx, cy - outerRadius);
    for(let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
}

// GAME 3: Tug of War
function initTugOfWar() {
    let power = 50;
    let pulls = 0;
    let specialAvailable = true;
    const pullBtn = document.getElementById('pull-btn');
    const strategyBtn = document.getElementById('strategy-btn');
    const meter = document.getElementById('tug-meter');

    // Opponent pulls back slowly
    setInterval(() => {
        if (power > 0) {
            power -= 0.5;
            updateTugMeter();
        }
        if (power <= 0) {
            loseLife('Your team fell!');
        }
    }, 500);

    pullBtn.addEventListener('click', () => {
        power += 1;
        pulls++;
        document.getElementById('pull-count').textContent = pulls;
        updateTugMeter();

        if (power >= 100) {
            winGame();
        }
    });

    strategyBtn.addEventListener('click', () => {
        if (specialAvailable && power >= 30 && power <= 50) {
            power += 20;
            specialAvailable = false;
            strategyBtn.disabled = true;
            strategyBtn.textContent = 'SPECIAL MOVE (Used)';
            updateTugMeter();
        }
    });

    function updateTugMeter() {
        meter.style.width = `${power}%`;
        document.getElementById('power-level').textContent = Math.round(power);

        if (power < 30) {
            meter.style.background = '#ef4444';
        } else if (power > 70) {
            meter.style.background = '#10b981';
        } else {
            meter.style.background = '#f59e0b';
        }
    }
}

// GAME 4: Marbles
function initMarbles() {
    let yourMarbles = 10;
    let opponentMarbles = 10;
    let round = 1;

    updateMarbleDisplay();

    document.querySelectorAll('.marble-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            playMarbleRound(btn.dataset.choice);
        });
    });

    function playMarbleRound(choice) {
        const hidden = Math.floor(Math.random() * 3) + 1;
        const isEven = hidden % 2 === 0;
        const correct = (choice === 'even' && isEven) || (choice === 'odd' && !isEven);

        const resultDiv = document.getElementById('marble-result');
        resultDiv.classList.remove('hidden');

        if (correct) {
            yourMarbles += hidden;
            opponentMarbles -= hidden;
            resultDiv.innerHTML = `<p class="win">✓ Correct! They had ${hidden} marble(s). You win!</p>`;
        } else {
            yourMarbles -= hidden;
            opponentMarbles += hidden;
            resultDiv.innerHTML = `<p class="lose">✗ Wrong! They had ${hidden} marble(s). You lose!</p>`;
        }

        round++;
        document.getElementById('marble-round').textContent = round;
        updateMarbleDisplay();

        setTimeout(() => {
            resultDiv.classList.add('hidden');
        }, 2000);

        if (yourMarbles >= 20) {
            winGame();
        } else if (yourMarbles <= 0) {
            loseLife('You lost all your marbles!');
        }
    }

    function updateMarbleDisplay() {
        document.getElementById('your-marbles').textContent = yourMarbles;
        document.getElementById('opponent-marbles').textContent = opponentMarbles;
    }
}

// GAME 5: Glass Bridge
function initGlassBridge() {
    let step = 0;
    let falls = 0;
    const container = document.getElementById('bridge-container');

    for (let i = 0; i < 9; i++) {
        const pair = document.createElement('div');
        pair.className = 'glass-pair';

        const safe = Math.random() < 0.5 ? 'left' : 'right';

        const left = document.createElement('button');
        left.className = 'glass-panel left';
        left.dataset.safe = safe === 'left';
        left.textContent = '⬜';

        const right = document.createElement('button');
        right.className = 'glass-panel right';
        right.dataset.safe = safe === 'right';
        right.textContent = '⬜';

        [left, right].forEach(panel => {
            panel.addEventListener('click', () => {
                if (panel.dataset.safe === 'true') {
                    panel.classList.add('safe');
                    panel.textContent = '✓';
                    step++;
                    document.getElementById('bridge-step').textContent = step;
                    pair.classList.add('completed');

                    if (step >= 9) {
                        winGame();
                    }
                } else {
                    panel.classList.add('broken');
                    panel.textContent = '✗';
                    falls++;
                    document.getElementById('bridge-falls').textContent = falls;

                    if (falls >= 3) {
                        loseLife('You fell through the glass!');
                    } else {
                        setTimeout(() => {
                            panel.classList.remove('broken');
                            panel.textContent = '⬜';
                        }, 1000);
                    }
                }
            });
        });

        pair.appendChild(left);
        pair.appendChild(right);
        container.appendChild(pair);
    }
}

// GAME 6: Squid Game
function initSquidGame() {
    let playerPos = { x: 150, y: 320 };
    let defenderPos = { x: 150, y: 180 };
    let moves = 0;
    let zone = 'START';

    const player = document.getElementById('player-squid');
    const defender = document.getElementById('defender-squid');

    document.querySelectorAll('.dir-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            movePlayer(btn.dataset.dir);
        });
    });

    // Defender AI
    setInterval(() => {
        defenderPos.x += (Math.random() - 0.5) * 20;
        defenderPos.y += (Math.random() - 0.5) * 10;
        defenderPos.x = Math.max(100, Math.min(200, defenderPos.x));
        defenderPos.y = Math.max(140, Math.min(250, defenderPos.y));
        defender.setAttribute('cx', defenderPos.x);
        defender.setAttribute('cy', defenderPos.y);
        checkCollision();
    }, 2000);

    function movePlayer(dir) {
        const step = 15;
        switch(dir) {
            case 'up': playerPos.y -= step; break;
            case 'down': playerPos.y += step; break;
            case 'left': playerPos.x -= step; break;
            case 'right': playerPos.x += step; break;
        }

        playerPos.x = Math.max(90, Math.min(210, playerPos.x));
        playerPos.y = Math.max(50, Math.min(350, playerPos.y));

        player.setAttribute('cx', playerPos.x);
        player.setAttribute('cy', playerPos.y);

        moves++;
        document.getElementById('move-count').textContent = moves;

        updateZone();
        checkCollision();
    }

    function updateZone() {
        if (playerPos.y < 150) {
            zone = 'WIN';
            document.getElementById('current-zone').textContent = 'WIN';
            winGame();
        } else if (playerPos.y < 250) {
            zone = 'BODY';
            document.getElementById('current-zone').textContent = 'BODY';
        }
    }

    function checkCollision() {
        const distance = Math.sqrt(
            Math.pow(playerPos.x - defenderPos.x, 2) +
            Math.pow(playerPos.y - defenderPos.y, 2)
        );
        if (distance < 20) {
            loseLife('Caught by defender!');
        }
    }
}

// Game completion
function winGame() {
    const game = GAMES[gameState.currentGameIndex];
    gameState.prizePool += game.prizeAmount;
    gameState.gamesCompleted++;
    updatePrizeDisplay();

    showNotification(`✓ Game ${game.id} Complete! +₩${(game.prizeAmount / 1000000000).toFixed(1)}B`, 'success');

    setTimeout(() => {
        loadGame(gameState.currentGameIndex + 1);
    }, 2000);
}

function loseLife(reason) {
    gameState.lives--;
    updateLivesDisplay();

    showNotification(`✗ ${reason} (-1 Life)`, 'error');

    if (gameState.lives <= 0) {
        endGame(false, 'You have been eliminated.');
    } else {
        setTimeout(() => {
            loadGame(gameState.currentGameIndex); // Retry
        }, 2000);
    }
}

function endGame(won, message) {
    clearInterval(gameState.timerInterval);

    hideScreen('game-screen');
    showScreen('result-screen');

    const timeElapsed = Math.floor((Date.now() - gameState.startTime) / 1000);
    const minutes = Math.floor(timeElapsed / 60);
    const seconds = timeElapsed % 60;

    if (won) {
        document.getElementById('result-icon').textContent = '🏆';
        document.getElementById('result-title').textContent = 'WINNER!';
        document.getElementById('result-title').style.color = '#10b981';
        document.getElementById('result-message').innerHTML = `
            <p>${message}</p>
            <p class="prize-announcement">You have won ₩45.6 BILLION!</p>
        `;
    } else {
        document.getElementById('result-icon').textContent = '💀';
        document.getElementById('result-title').textContent = 'ELIMINATED';
        document.getElementById('result-title').style.color = '#ef4444';
        document.getElementById('result-message').innerHTML = `<p>${message}</p>`;
    }

    document.getElementById('games-completed').textContent = `${gameState.gamesCompleted}/6`;
    document.getElementById('final-lives').textContent = `${gameState.lives}/3`;
    document.getElementById('time-taken').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('final-prize').textContent = `₩${(gameState.prizePool / 1000000000).toFixed(1)}B`;
}

function showNotification(message, type) {
    const notif = document.createElement('div');
    notif.className = `notification ${type}`;
    notif.textContent = message;
    document.body.appendChild(notif);

    setTimeout(() => notif.classList.add('show'), 100);
    setTimeout(() => {
        notif.classList.remove('show');
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// Helper functions
function showScreen(id) {
    document.getElementById(id).classList.add('active');
}

function hideScreen(id) {
    document.getElementById(id).classList.remove('active');
}

// Console Easter Egg
console.log('%c█ △ ○', 'font-size: 40px; color: #10b981;');
console.log('%cWelcome to Squid Game', 'font-size: 20px; color: #ef4444; font-weight: bold;');
console.log('%c456 Players. 6 Games. ₩45.6 Billion.', 'font-size: 14px; color: #6366f1;');

