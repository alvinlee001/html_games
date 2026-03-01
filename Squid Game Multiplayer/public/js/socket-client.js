// Socket.io client wrapper
const socket = io();

// Log connection status
socket.on('connect', () => {
    console.log('✅ Connected to server:', socket.id);
});

socket.on('disconnect', (reason) => {
    console.log('❌ Disconnected:', reason);
});

socket.on('connect_error', (error) => {
    console.error('⚠️ Connection error:', error);
});

// Get player data from session storage
const playerId = sessionStorage.getItem('playerId');
const playerName = sessionStorage.getItem('playerName');
const sessionId = sessionStorage.getItem('sessionId');

console.log('Player data from session:', { playerId, playerName, sessionId });

// Helper functions
function showNotification(message, type = 'info') {
    const notif = document.createElement('div');
    notif.className = `notification ${type}`;
    notif.textContent = message;
    document.body.appendChild(notif);

    setTimeout(() => notif.remove(), 4000);
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId)?.classList.add('active');
}

// Export for use in other files
window.gameUtils = {
    socket,
    playerId,
    playerName,
    sessionId,
    showNotification,
    showScreen
};

