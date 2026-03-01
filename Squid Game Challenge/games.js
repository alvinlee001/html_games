// SQUID GAME - Game Definitions
// 6 iconic games from the show, adapted for browser play

const GAMES = [
    {
        id: 1,
        name: "Red Light, Green Light",
        korean: "무궁화 꽃이 피었습니다",
        instruction: "Click ONLY when the light is GREEN. Stop immediately on RED!",
        description: "The doll is watching. Move forward when green, freeze when red. Reach the finish line before time runs out!",
        type: "reaction",
        timeLimit: 30,
        prizeAmount: 7600000000, // 7.6 billion won
        setup: function() {
            return `
                <div class="game-red-light">
                    <div class="doll-container">
                        <div class="doll" id="doll">
                            <div class="doll-head">👧</div>
                            <div class="doll-status" id="doll-status">🟢 GREEN LIGHT</div>
                        </div>
                    </div>
                    
                    <div class="progress-track">
                        <div class="player-icon" id="player-position">🏃</div>
                        <div class="finish-line">🏁</div>
                        <div class="progress-bar">
                            <div class="progress-fill" id="progress-fill" style="width: 0%"></div>
                        </div>
                    </div>
                    
                    <div class="game-controls">
                        <button id="move-btn" class="move-btn">MOVE FORWARD</button>
                        <p class="hint">Click to move when GREEN. Stop clicking when RED!</p>
                    </div>
                    
                    <div class="game-stats">
                        <span>Progress: <span id="progress-percent">0</span>%</span>
                        <span id="violations">Violations: 0/3</span>
                    </div>
                </div>
            `;
        }
    },

    {
        id: 2,
        name: "Honeycomb / Dalgona Candy",
        korean: "달고나",
        instruction: "Trace the shape carefully without breaking it!",
        description: "Extract the shape from the honeycomb candy without breaking it. One mistake could be fatal.",
        type: "precision",
        timeLimit: 45,
        prizeAmount: 8200000000, // 8.2 billion won
        setup: function() {
            return `
                <div class="game-honeycomb">
                    <div class="honeycomb-container">
                        <h3>Choose Your Shape:</h3>
                        <div class="shapes-select" id="shapes-select">
                            <button class="shape-btn" data-shape="triangle">△ Triangle</button>
                            <button class="shape-btn" data-shape="circle">○ Circle</button>
                            <button class="shape-btn" data-shape="star">☆ Star</button>
                            <button class="shape-btn" data-shape="umbrella">☂ Umbrella</button>
                        </div>
                    </div>
                    
                    <div id="tracing-area" class="tracing-area hidden">
                        <canvas id="honeycomb-canvas" width="400" height="400"></canvas>
                        <div class="tracing-instructions">
                            <p>Trace around the shape carefully!</p>
                            <p class="warning">Stay inside the lines. <span id="mistakes">Mistakes: 0/3</span></p>
                        </div>
                        <button id="check-honeycomb" class="game-btn">Check Result</button>
                    </div>
                </div>
            `;
        }
    },

    {
        id: 3,
        name: "Tug of War",
        korean: "줄다리기",
        instruction: "Click rapidly to pull! Use strategy at the right moment!",
        description: "Pure teamwork and strength. Pull harder than your opponents or fall to your doom.",
        type: "button-mash",
        timeLimit: 40,
        prizeAmount: 9400000000, // 9.4 billion won
        setup: function() {
            return `
                <div class="game-tug-of-war">
                    <div class="tug-visual">
                        <div class="platform left-platform">Your Team</div>
                        <div class="rope-container">
                            <div class="rope">
                                <div class="rope-marker" id="rope-marker">⚫</div>
                            </div>
                            <div class="center-line">|</div>
                        </div>
                        <div class="platform right-platform">Opponents</div>
                    </div>
                    
                    <div class="tug-meter">
                        <div class="meter-bar">
                            <div class="meter-fill" id="tug-meter" style="width: 50%"></div>
                        </div>
                        <div class="meter-labels">
                            <span>YOU LOSE</span>
                            <span>CENTER</span>
                            <span>YOU WIN</span>
                        </div>
                    </div>
                    
                    <div class="tug-controls">
                        <button id="pull-btn" class="pull-btn">PULL!</button>
                        <button id="strategy-btn" class="strategy-btn">SPECIAL MOVE (Ready)</button>
                        <p class="hint">Click PULL rapidly! Use SPECIAL MOVE at 40% to surge forward!</p>
                    </div>
                    
                    <div class="tug-stats">
                        <span>Your Power: <span id="power-level">50</span>%</span>
                        <span>Pulls: <span id="pull-count">0</span></span>
                    </div>
                </div>
            `;
        }
    },

    {
        id: 4,
        name: "Marbles",
        korean: "구슬치기",
        instruction: "Guess correctly to win marbles from your opponent!",
        description: "A game of trust and betrayal. Win 10 marbles before your opponent does.",
        type: "strategy",
        timeLimit: 60,
        prizeAmount: 10500000000, // 10.5 billion won
        setup: function() {
            return `
                <div class="game-marbles">
                    <div class="marbles-intro">
                        <h3>Rules:</h3>
                        <p>You and your partner each have 10 marbles.</p>
                        <p>Each round, your partner hides marbles in their hand (1-3).</p>
                        <p>Guess if it's <strong>EVEN</strong> or <strong>ODD</strong>.</p>
                        <p>Correct guess: You win their marbles. Wrong: You lose yours.</p>
                        <p>First to 20 marbles wins. Reach 0 and you're eliminated.</p>
                    </div>
                    
                    <div class="marbles-score">
                        <div class="player-marbles">
                            <h4>Your Marbles</h4>
                            <div class="marbles-count" id="your-marbles">10</div>
                            <div class="marbles-visual" id="your-marbles-visual"></div>
                        </div>
                        <div class="vs">VS</div>
                        <div class="opponent-marbles">
                            <h4>Opponent's Marbles</h4>
                            <div class="marbles-count" id="opponent-marbles">10</div>
                            <div class="marbles-visual" id="opponent-marbles-visual"></div>
                        </div>
                    </div>
                    
                    <div class="marbles-game" id="marbles-game">
                        <div class="round-info">
                            <p>Round <span id="marble-round">1</span></p>
                            <p>Opponent is hiding marbles...</p>
                        </div>
                        
                        <div class="hidden-hand">
                            <div class="hand">✊</div>
                            <p>How many marbles? (1-3)</p>
                        </div>
                        
                        <div class="marble-choice">
                            <button class="marble-btn" data-choice="even">EVEN</button>
                            <button class="marble-btn" data-choice="odd">ODD</button>
                        </div>
                    </div>
                    
                    <div id="marble-result" class="marble-result hidden"></div>
                </div>
            `;
        }
    },

    {
        id: 5,
        name: "Glass Bridge",
        korean: "유리다리",
        instruction: "Choose the correct glass panel - tempered or normal!",
        description: "18 panels. Choose correctly or fall to your death. Trust your instincts.",
        type: "memory",
        timeLimit: 50,
        prizeAmount: 13800000000, // 13.8 billion won
        setup: function() {
            return `
                <div class="game-glass-bridge">
                    <div class="bridge-view">
                        <div class="bridge-container" id="bridge-container">
                            <!-- 9 pairs of glass panels -->
                        </div>
                    </div>
                    
                    <div class="bridge-info">
                        <p class="bridge-instruction">Choose LEFT or RIGHT</p>
                        <p class="bridge-warning">One is tempered glass (safe). One is normal glass (fatal).</p>
                        <p class="bridge-hint">Hint: Look for subtle differences in the glass reflection...</p>
                    </div>
                    
                    <div class="bridge-progress">
                        <span>Progress: <span id="bridge-step">0</span>/9</span>
                        <span>Falls: <span id="bridge-falls">0</span>/3</span>
                    </div>
                </div>
            `;
        }
    },

    {
        id: 6,
        name: "Squid Game",
        korean: "오징어게임",
        instruction: "Navigate the squid shape to reach the winning zone!",
        description: "The final game. A test of speed, strategy, and survival. Winner takes all.",
        type: "navigation",
        timeLimit: 60,
        prizeAmount: 45600000000, // 45.6 billion won (full prize)
        setup: function() {
            return `
                <div class="game-squid">
                    <div class="squid-intro">
                        <h3>The Final Game</h3>
                        <p>Navigate through the squid diagram from START to WIN.</p>
                        <p>You're on OFFENSE. Opponent is on DEFENSE.</p>
                        <p>Use arrow keys or click zones to move.</p>
                        <p>Reach the WIN zone without being caught!</p>
                    </div>
                    
                    <div class="squid-board">
                        <svg viewBox="0 0 300 400" class="squid-diagram">
                            <!-- Squid shape -->
                            <circle cx="150" cy="100" r="60" fill="#2dd4bf" stroke="#0f172a" stroke-width="3" />
                            <rect x="120" y="150" width="60" height="100" fill="#2dd4bf" stroke="#0f172a" stroke-width="3" />
                            <polygon points="90,250 150,350 210,250" fill="#2dd4bf" stroke="#0f172a" stroke-width="3" />
                            
                            <!-- Labels -->
                            <text x="150" y="110" text-anchor="middle" fill="#0f172a" font-size="16" font-weight="bold">WIN</text>
                            <text x="150" y="200" text-anchor="middle" fill="#0f172a" font-size="14">BODY</text>
                            <text x="150" y="310" text-anchor="middle" fill="#0f172a" font-size="16" font-weight="bold">START</text>
                            
                            <!-- Player -->
                            <circle id="player-squid" cx="150" cy="320" r="10" fill="#ef4444" />
                            
                            <!-- Defender -->
                            <circle id="defender-squid" cx="150" cy="180" r="10" fill="#3b82f6" />
                        </svg>
                    </div>
                    
                    <div class="squid-controls">
                        <div class="direction-pad">
                            <button class="dir-btn" data-dir="up">↑</button>
                            <div class="dir-row">
                                <button class="dir-btn" data-dir="left">←</button>
                                <button class="dir-btn" data-dir="down">↓</button>
                                <button class="dir-btn" data-dir="right">→</button>
                            </div>
                        </div>
                        <p class="hint">Navigate carefully! Defender moves every 2 seconds.</p>
                    </div>
                    
                    <div class="squid-stats">
                        <span>Zone: <span id="current-zone">START</span></span>
                        <span>Moves: <span id="move-count">0</span></span>
                    </div>
                </div>
            `;
        }
    }
];

// Prize pool calculations
const TOTAL_PRIZE = 45600000000; // 45.6 billion won
const PRIZE_PER_GAME = TOTAL_PRIZE / 6;

