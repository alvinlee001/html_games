// SQUID GAME MULTIPLAYER - Node.js Server
// Supports 22 players + 1 game master

const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Game state (in-memory)
let gameState = {
  sessionId: uuidv4(),
  phase: 'lobby', // lobby | game1 | game2 | game3 | game4 | game5 | game6 | awards
  players: [],
  eliminatedPlayers: [],
  currentGame: 1,
  gameStartTime: null,
  gameData: {} // Game-specific data
};

// Helper functions
function resetGame() {
  gameState = {
    sessionId: uuidv4(),
    phase: 'lobby',
    players: [],
    eliminatedPlayers: [],
    currentGame: 1,
    gameStartTime: null,
    gameData: {}
  };
  console.log('🔄 Game reset. New session:', gameState.sessionId);
}

function broadcastGameState() {
  // Send to all players
  io.emit('game:state', {
    phase: gameState.phase,
    currentGame: gameState.currentGame,
    playerCount: gameState.players.length,
    eliminatedCount: gameState.eliminatedPlayers.length
  });

  // Send detailed state to game master
  io.to('master').emit('master:state', gameState);
}

function addPlayer(name, socketId) {
  const player = {
    id: uuidv4(),
    socketId: socketId,
    name: name,
    lives: 3,
    score: 0,
    status: 'alive',
    gameStats: {
      redLightPosition: 0,
      tugOfWarTeam: null,
      honeycombPairId: null,
      glassBridgeOrder: null,
      marblesScore: 0
    }
  };

  gameState.players.push(player);
  console.log(`✅ Player joined: ${name} (${gameState.players.length}/22)`);
  return player;
}

function eliminatePlayer(playerId, reason) {
  const playerIndex = gameState.players.findIndex(p => p.id === playerId);
  if (playerIndex !== -1) {
    const player = gameState.players[playerIndex];
    player.status = 'eliminated';
    player.eliminationReason = reason;

    gameState.eliminatedPlayers.push(player);
    gameState.players.splice(playerIndex, 1);

    // Notify player
    io.to(player.socketId).emit('player:eliminated', {
      reason: reason,
      finalStats: player
    });

    console.log(`💀 Player eliminated: ${player.name} - ${reason}`);
    broadcastGameState();
  }
}

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('🔌 New connection:', socket.id);

  // Send initial game state to newly connected client
  socket.emit('game:state', {
    phase: gameState.phase,
    currentGame: gameState.currentGame,
    playerCount: gameState.players.length,
    eliminatedCount: gameState.eliminatedPlayers.length
  });

  // Player registration
  socket.on('player:register', (data) => {
    console.log('📝 Player registration attempt:', data.name);

    if (gameState.phase !== 'lobby') {
      socket.emit('error', { message: 'Game already started!' });
      return;
    }

    if (gameState.players.length >= 22) {
      socket.emit('error', { message: 'Game is full (22 players max)' });
      return;
    }

    const player = addPlayer(data.name, socket.id);
    socket.emit('player:registered', { player: player, sessionId: gameState.sessionId });
    broadcastGameState();
  });

  // Player identification (when they load the player view)
  socket.on('player:identify', (data) => {
    console.log('🔍 Player identifying:', data.playerName, 'with ID:', data.playerId);

    // Find the player and update their socket ID
    const player = gameState.players.find(p => p.id === data.playerId);
    if (player) {
      console.log(`✅ Updated socket for ${player.name}: ${player.socketId} → ${socket.id}`);
      player.socketId = socket.id;
      player.status = 'alive';
      broadcastGameState();
    } else {
      console.log(`⚠️ Player ${data.playerName} not found, may have been eliminated or session expired`);
      // Player not in game, might need to re-register
      socket.emit('error', { message: 'Player session not found. Please register again.' });
    }
  });

  // Game Master registration
  socket.on('master:register', () => {
    socket.join('master');
    socket.emit('master:registered', { sessionId: gameState.sessionId });
    socket.emit('master:state', gameState);
    console.log('👑 Game Master connected');
  });

  // Game Master controls
  socket.on('master:startGame', () => {
    if (gameState.players.length < 2) {
      socket.emit('error', { message: 'Need at least 2 players to start' });
      return;
    }

    gameState.phase = 'game1';
    gameState.gameStartTime = Date.now();
    io.emit('game:start', { game: 1 });
    broadcastGameState();
    console.log(`🎮 Game 1 started with ${gameState.players.length} players!`);
  });

  socket.on('master:nextPhase', () => {
    const phaseOrder = ['lobby', 'game1', 'game2', 'game3', 'game4', 'game5', 'game6', 'awards'];
    const currentIndex = phaseOrder.indexOf(gameState.phase);
    if (currentIndex < phaseOrder.length - 1) {
      gameState.phase = phaseOrder[currentIndex + 1];
      gameState.currentGame = currentIndex + 1;
      io.emit('game:start', { game: gameState.currentGame });
      broadcastGameState();
      console.log(`⏭️  Moving to ${gameState.phase}`);
    }
  });

  socket.on('master:reset', () => {
    resetGame();
    io.emit('game:reset');
    broadcastGameState();
  });

  socket.on('master:endFinalGame', (data) => {
    if (!gameState.gameData.finalTeams) return;

    const winningTeam = data.winner;
    console.log(`🏆 FINAL CHAMPIONSHIP WON BY TEAM ${winningTeam}!`);

    gameState.players.forEach(player => {
      const won = player.gameStats.finalTeam === winningTeam;
      io.to(player.socketId).emit('game6:result', {
        won: won,
        winningTeam: winningTeam
      });

      if (won) {
        player.score += 5000;
        console.log(`🏆 ${player.name} is a CHAMPION!`);
      }
    });

    broadcastGameState();
  });

  // Game 1: Red Light, Green Light
  socket.on('game1:move', (data) => {
    const player = gameState.players.find(p => p.socketId === socket.id);
    if (!player) return;

    player.gameStats.redLightPosition += data.progress || 10;
    socket.emit('game1:update', { position: player.gameStats.redLightPosition });

    if (player.gameStats.redLightPosition >= 100) {
      socket.emit('game1:complete');
      player.score += 1000; // Bonus for completing
    }

    broadcastGameState();
  });

  socket.on('game1:violation', (data) => {
    const player = gameState.players.find(p => p.socketId === socket.id);
    if (!player) return;

    console.log(`⚠️ ${player.name} violated red light rules! (${data.violations} violations)`);

    // Lose 1 life
    player.lives -= 1;
    console.log(`💔 ${player.name} loses 1 life. Lives remaining: ${player.lives}`);

    // Notify the player
    socket.emit('lives:updated', { lives: player.lives });

    // Check if eliminated
    if (player.lives <= 0) {
      eliminatePlayer(player.id, 'Violated red light rules (3 violations)');
    }

    broadcastGameState();
  });

  // Game 2: Tug of War
  socket.on('game2:pull', () => {
    const player = gameState.players.find(p => p.socketId === socket.id);
    if (!player || !player.gameStats.tugOfWarTeam) return;

    // Initialize game data if needed
    if (!gameState.gameData.tugOfWar) {
      gameState.gameData.tugOfWar = { teamA: 50, teamB: 50 };
    }

    const team = player.gameStats.tugOfWarTeam;
    if (team === 'A') {
      gameState.gameData.tugOfWar.teamA += 0.5;
      gameState.gameData.tugOfWar.teamB -= 0.5;
    } else {
      gameState.gameData.tugOfWar.teamB += 0.5;
      gameState.gameData.tugOfWar.teamA -= 0.5;
    }

    io.emit('game2:update', gameState.gameData.tugOfWar);
  });

  // Game 3: Honeycomb
  socket.on('game3:progress', (data) => {
    const player = gameState.players.find(p => p.socketId === socket.id);
    if (!player) return;

    player.gameStats.honeycombProgress = data.progress;
    socket.emit('game3:update', { progress: data.progress });
    broadcastGameState();
  });

  // Game 4: Glass Bridge
  socket.on('game4:volunteer', (data) => {
    const player = gameState.players.find(p => p.socketId === socket.id);
    if (!player) return;

    player.gameStats.glassBridgeOrder = data.order;
    socket.emit('game4:confirmed', { order: data.order });
    broadcastGameState();
  });

  socket.on('game4:step', (data) => {
    const player = gameState.players.find(p => p.socketId === socket.id);
    if (!player) return;

    const success = data.choice === 'correct'; // Determined by server
    socket.emit('game4:result', { success: success });

    if (!success) {
      player.lives -= 1;
      if (player.lives <= 0) {
        eliminatePlayer(player.id, 'Fell through glass bridge');
      }
    }

    broadcastGameState();
  });

  // Game 5: Marbles
  socket.on('game5:score', (data) => {
    const player = gameState.players.find(p => p.socketId === socket.id);
    if (!player) return;

    player.gameStats.marblesScore = data.score;
    socket.emit('game5:update', { score: data.score });
    broadcastGameState();
  });

  // Disconnection
  socket.on('disconnect', () => {
    const player = gameState.players.find(p => p.socketId === socket.id);
    if (player) {
      console.log(`❌ Player disconnected: ${player.name}`);
      // Keep player in game but mark as disconnected
      player.status = 'disconnected';
      broadcastGameState();
    }
  });
});

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'register.html'));
});

app.get('/player', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'player.html'));
});

app.get('/master', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'master.html'));
});

// Start server
server.listen(PORT, () => {
  console.log('\n🦑 SQUID GAME MULTIPLAYER SERVER');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`📡 Server running on port ${PORT}`);
  console.log(`🌐 Local:    http://localhost:${PORT}`);
  console.log(`👤 Register: http://localhost:${PORT}/register`);
  console.log(`🎮 Master:   http://localhost:${PORT}/master`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`📋 Session ID: ${gameState.sessionId}`);
  console.log('⏳ Waiting for players to join...\n');
});

