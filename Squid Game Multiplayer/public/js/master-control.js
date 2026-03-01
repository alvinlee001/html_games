// Game Master Control Logic
const socket = io();

let gameState = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    socket.emit('master:register');
    setupSocketListeners();
});

function setupSocketListeners() {
    socket.on('master:registered', (data) => {
        document.getElementById('sessionId').textContent = data.sessionId;
        console.log('✅ Game Master registered');
    });

    socket.on('master:state', (state) => {
        gameState = state;
        updateDashboard(state);
    });

    socket.on('game:state', (state) => {
        // Update from broadcasts too
        console.log('Game state update:', state);
    });
}

function updateDashboard(state) {
    // Update counts
    document.getElementById('playerCount').textContent = state.players.length;
    document.getElementById('eliminatedCount').textContent = state.eliminatedPlayers.length;
    document.getElementById('aliveCount').textContent = state.players.length;
    document.getElementById('currentPhase').textContent = state.phase.toUpperCase();

    // Update current game display
    const gameNames = ['Lobby', 'Red Light Green Light', 'Tug of War', 'Honeycomb', 'Glass Bridge', 'Marbles', 'Championship'];
    document.getElementById('currentGameDisplay').textContent = gameNames[state.currentGame] || 'Lobby';
    document.getElementById('gamesCompleted').textContent = `${state.currentGame}/6`;

    // Update players list
    updatePlayersList(state.players);
    updateEliminatedList(state.eliminatedPlayers);
    updateLeaderboard(state.players);
    updateStats(state.players);

    // Update button states
    if (state.phase === 'lobby') {
        const startBtn = document.getElementById('startGameBtn');
        startBtn.disabled = state.players.length < 2;
        if (state.players.length < 2) {
            startBtn.textContent = `Need 2+ Players (${state.players.length}/2)`;
        } else {
            startBtn.textContent = `START GAME 1 (${state.players.length} players)`;
        }
        document.getElementById('nextPhaseBtn').disabled = true;
    } else {
        document.getElementById('startGameBtn').style.display = 'none';
        document.getElementById('nextPhaseBtn').disabled = false;
    }
}

function updatePlayersList(players) {
    const container = document.getElementById('playersList');
    container.innerHTML = players.map(p => `
        <div class="player-card-master ${p.status !== 'alive' ? 'dead' : ''}">
            <div class="name">${p.name}</div>
            <div class="lives">${'♥'.repeat(p.lives)}${'♡'.repeat(3 - p.lives)}</div>
            <div class="score">Score: ${p.score}</div>
        </div>
    `).join('');
}

function updateEliminatedList(eliminated) {
    const container = document.getElementById('eliminatedList');
    if (eliminated.length === 0) {
        container.innerHTML = '<p class="empty-state">No eliminations yet</p>';
    } else {
        container.innerHTML = eliminated.map(p => `
            <div class="eliminated-badge">${p.name}</div>
        `).join('');
    }
}

function updateLeaderboard(players) {
    const sorted = [...players].sort((a, b) => b.score - a.score).slice(0, 10);
    const container = document.getElementById('leaderboard');

    if (sorted.length === 0) {
        container.innerHTML = '<p class="empty-state">No players yet</p>';
    } else {
        container.innerHTML = sorted.map((p, i) => `
            <div class="leaderboard-item">
                <span class="rank">#${i + 1}</span>
                <span class="name">${p.name}</span>
                <span class="score">${p.score}</span>
            </div>
        `).join('');
    }
}

function updateStats(players) {
    if (players.length === 0) return;

    const avgLives = (players.reduce((sum, p) => sum + p.lives, 0) / players.length).toFixed(1);
    const totalScore = players.reduce((sum, p) => sum + p.score, 0);

    document.getElementById('avgLives').textContent = avgLives;
    document.getElementById('totalScore').textContent = totalScore;
}

// Control functions
function startGame() {
    if (confirm('Start Game 1: Red Light, Green Light?')) {
        socket.emit('master:startGame');
    }
}

function nextPhase() {
    const gameNames = ['', 'Red Light Green Light', 'Tug of War', 'Honeycomb', 'Glass Bridge', 'Marbles', 'Championship', 'Awards'];
    const nextGame = gameState.currentGame + 1;

    if (nextGame <= 6) {
        if (confirm(`Start Game ${nextGame}: ${gameNames[nextGame]}?`)) {
            socket.emit('master:nextPhase');
        }
    } else {
        if (confirm('Show awards ceremony?')) {
            socket.emit('master:nextPhase');
        }
    }
}

function pauseGame() {
    alert('Game paused. Click OK to resume.');
}

function resetGame() {
    if (confirm('Are you sure you want to reset the entire game? All progress will be lost!')) {
        socket.emit('master:reset');
        location.reload();
    }
}

function showAnnouncement() {
    document.getElementById('announcementModal').classList.add('active');
}

function closeModal() {
    document.getElementById('announcementModal').classList.remove('active');
}

function sendAnnouncement() {
    const text = document.getElementById('announcementText').value.trim();
    if (text) {
        socket.emit('master:announce', { message: text });
        alert('Announcement sent to all players!');
        closeModal();
        document.getElementById('announcementText').value = '';
    }
}

function formTeams() {
    if (!gameState || gameState.players.length < 2) {
        alert('Need at least 2 players to form teams!');
        return;
    }

    // Flexible team formation: works with any number of players
    const players = [...gameState.players];
    const half = Math.ceil(players.length / 2);

    // Shuffle for fairness
    for (let i = players.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [players[i], players[j]] = [players[j], players[i]];
    }

    const teamA = players.slice(0, half);
    const teamB = players.slice(half);

    const message = `
TEAMS FORMED (${players.length} players total):

Team A (${teamA.length} players):
${teamA.map(p => p.name).join(', ')}

Team B (${teamB.length} players):
${teamB.map(p => p.name).join(', ')}

${players.length < 6 ? '\n⚠️ Small team size - Perfect for testing!' : ''}
    `;

    alert(message);

    // Emit to server to store team assignments
    socket.emit('master:teamsFormed', { teamA: teamA.map(p => p.id), teamB: teamB.map(p => p.id) });
}

function endFinalGame() {
    if (!gameState || !gameState.gameData.finalTeams) {
        alert('Final game not started yet!');
        return;
    }

    const teamAScore = gameState.gameData.finalTeams.teamA;
    const teamBScore = gameState.gameData.finalTeams.teamB;
    const winner = teamAScore > teamBScore ? 'A' : 'B';

    if (confirm(`End final game?\n\nTeam A: ${teamAScore}\nTeam B: ${teamBScore}\n\nWinner: Team ${winner}`)) {
        socket.emit('master:endFinalGame', { winner: winner });
    }
}

