# 🦑 Squid Game Multiplayer - Technical Specification

## Complete Architecture Design for Real-Time Multiplayer Experience

---

## 📋 Executive Summary

A **full-featured multiplayer Squid Game** where 4-10 players compete simultaneously in psychological games. One facilitator controls the game flow via Game Master dashboard. Players compete, vote, form alliances, and betray each other to survive.

**Key Innovation:** Real psychological gameplay with voting, alliances, and player elimination through democratic decisions.

---

## 🎯 Core Requirements

### Must-Have Features:
1. ✅ **Player Registration** - Enter name, get unique player ID
2. ✅ **Game Master Dashboard** - Control game flow, see all players
3. ✅ **8 Psychological Games** - Not just skill, but strategy and betrayal
4. ✅ **Real-Time Updates** - All players see live changes
5. ✅ **Voting/Elimination** - Democratic player removal
6. ✅ **Alliance System** - Form teams, betray for advantage
7. ✅ **Live Leaderboard** - Real-time scoring
8. ✅ **Dramatic Announcements** - Eliminations broadcast to all

### Duration:
- **Total:** 45-60 minutes
- **Per Game:** 3-7 minutes
- **8 Games Total**

### Player Count:
- **Minimum:** 4 players + 1 game master
- **Optimal:** 6-8 players + 1 game master
- **Maximum:** 10 players + 1 game master

---

## 🏗️ Technical Architecture

### Stack Decision:

```
Frontend:  HTML5 + CSS3 + Vanilla JavaScript
Backend:   Node.js + Express + Socket.io
Storage:   In-memory (session-based, no database needed)
Hosting:   Local server + ngrok tunnel
```

### Why This Stack?
- ✅ No database setup needed
- ✅ Works with ngrok immediately
- ✅ Socket.io for real-time updates
- ✅ Simple to deploy
- ✅ Session resets between games (clean state)

---

## 🗂️ File Structure

```
Squid Game Multiplayer/
├── server.js                 # Node.js + Socket.io server
├── package.json              # Dependencies
│
├── public/
│   ├── index.html           # Landing page (join/create game)
│   ├── register.html        # Player registration
│   ├── player.html          # Player game view
│   ├── master.html          # Game master dashboard
│   │
│   ├── css/
│   │   ├── common.css       # Shared styles
│   │   ├── player.css       # Player-specific
│   │   └── master.css       # Master dashboard styles
│   │
│   ├── js/
│   │   ├── socket-client.js # Socket.io client wrapper
│   │   ├── player-game.js   # Player game logic
│   │   ├── master-control.js# Master control logic
│   │   └── games/
│   │       ├── game1-redlight.js
│   │       ├── game2-vote.js
│   │       ├── game3-marbles.js
│   │       ├── game4-glassbridge.js
│   │       ├── game5-alliance.js
│   │       ├── game6-auction.js
│   │       ├── game7-dilemma.js
│   │       └── game8-squid.js
│   │
│   └── assets/
│       └── sounds/           # Sound effects (optional)
│
├── ARCHITECTURE.md           # This file
├── SETUP.md                  # Setup instructions
└── README.md                 # Game documentation
```

---

## 🎮 The 8 Psychological Games

### Game 1: Red Light, Green Light 🚦
**Type:** Skill-based (warm-up)  
**Duration:** 2-3 minutes  
**Mechanics:**
- All players see same "light" status
- Click to move forward when GREEN
- Last 3 players to finish are "marked" (vulnerable in next vote)
- First player gets immunity token

**Psychological Element:** Speed vs. safety - rush and risk elimination marking

---

### Game 2: Democratic Elimination Vote 🗳️
**Type:** Pure psychological  
**Duration:** 5 minutes  
**Mechanics:**
- Players vote to eliminate 1-2 players
- Anonymous voting (Game Master sees who voted what)
- Marked players from Game 1 are vulnerable
- Can form alliances in 2-minute discussion period
- Players with immunity can't be voted out

**Psychological Elements:**
- Alliance formation
- Betrayal opportunities
- Scapegoating
- Self-preservation

**Outcome:** 1-2 players ELIMINATED

---

### Game 3: Marble Trade 🎯
**Type:** Partner-based deception  
**Duration:** 5 minutes  
**Mechanics:**
- Players paired randomly
- Each has 10 marbles
- Trade/gamble with partner
- Win partner's marbles OR share equally (choice)
- Players with 0 marbles are vulnerable in next vote
- Players with 15+ marbles get immunity

**Psychological Elements:**
- Trust vs. greed
- Betrayal of partner
- Risk assessment

---

### Game 4: Glass Bridge Team Selection 🌉
**Type:** Strategic positioning  
**Duration:** 5 minutes  
**Mechanics:**
- Players choose crossing order (1-8)
- Early crossers risk falling (50/50 per step)
- Late crossers safer but might run out of time
- Fallen players lose 1 life (not eliminated yet)
- Teams form based on crossing success

**Psychological Elements:**
- Risk vs. reward
- Selfishness (letting others go first)
- Team dynamics

---

### Game 5: Secret Alliance Challenge 🤝
**Type:** Hidden information  
**Duration:** 7 minutes  
**Mechanics:**
- Players secretly form 2-3 person alliances
- Alliance members protect each other in mini-challenges
- BUT: One "traitor" role given randomly
- Traitor can betray alliance for double points
- Alliance members vote to eliminate suspected traitor

**Psychological Elements:**
- Trust within groups
- Paranoia about traitor
- Betrayal payoff
- Group dynamics

---

### Game 6: Resource Auction 💰
**Type:** Economic strategy  
**Duration:** 5 minutes  
**Mechanics:**
- Players bid "lives" for advantages:
  - Immunity (1 life)
  - Extra vote power (1 life)
  - Steal someone's immunity (2 lives)
  - Force someone into danger zone (2 lives)
- Blind bidding - highest bid wins
- Can go into "debt" (negative lives = elimination next game)

**Psychological Elements:**
- Risk management
- Aggressive vs. passive play
- Targeting rivals

---

### Game 7: Moral Dilemma Challenges ⚖️
**Type:** Ethical decisions with consequences  
**Duration:** 7 minutes  
**Mechanics:**
- Players face 5 dilemmas like:
  - "Eliminate 1 player or everyone loses a life"
  - "Give your immunity to someone or take someone's life"
  - "Vote publicly or anonymously (public votes count double)"
- Majority vote decides group actions
- Individual decisions affect personal score

**Psychological Elements:**
- Sacrifice vs. selfishness
- Public vs. private morality
- Group pressure
- Reputation management

---

### Game 8: Final Squid Game Battle 🦑
**Type:** Head-to-head finale (Top 3 players)  
**Duration:** 5-8 minutes  
**Mechanics:**
- Remaining 3 players compete
- Quick reflex challenges
- Strategy choices
- Winner takes all prize pool
- 2nd/3rd place get partial rewards

**Psychological Elements:**
- Final betrayals
- Desperation moves
- All-or-nothing stakes

---

## 🔄 Game Flow Architecture

### Session Lifecycle:

```
1. LOBBY PHASE (5 min)
   ├── Players join with names
   ├── Game Master sees player list
   ├── Master starts when 4+ players ready
   └── Brief rules explanation

2. GAME LOOP (40-50 min)
   ├── For each game (1-8):
   │   ├── Master introduces game
   │   ├── Players see instructions
   │   ├── Game plays out (2-7 min)
   │   ├── Results calculated
   │   ├── Eliminations announced
   │   └── Leaderboard updated
   └── Next game loads

3. FINALE (5 min)
   ├── Winner announcement
   ├── Final statistics
   ├── MVP awards
   └── Play again option
```

---

## 📡 Real-Time Communication Protocol

### Socket.io Events:

#### Client → Server:
```javascript
'player:join'          // Player registers
'player:ready'         // Player ready for game
'game:action'          // Player takes action in game
'vote:cast'            // Player votes
'alliance:form'        // Player creates alliance
'bid:place'            // Player bids in auction
'chat:send'            // Player sends message (optional)
```

#### Server → Clients:
```javascript
'game:state'           // Full game state update
'player:eliminated'    // Player elimination announcement
'game:start'           // Game begins
'game:end'             // Game ends, show results
'vote:results'         // Voting results reveal
'leaderboard:update'   // Live leaderboard change
'announcement'         // Dramatic announcements
'timer:update'         // Countdown timer
```

#### Server → Game Master Only:
```javascript
'master:control'       // Master dashboard state
'master:vote-details'  // Who voted for whom
'master:alliances'     // Secret alliance information
'master:analytics'     // Player behavior analytics
```

---

## 💾 Data Models

### Game State (In-Memory):
```javascript
{
  sessionId: "abc123",
  gamePhase: "game3", // lobby | game1-8 | voting | results | finale
  players: [
    {
      id: "p1",
      name: "Alice",
      lives: 3,
      score: 2500,
      isAlive: true,
      isImmune: false,
      markedForDanger: false,
      alliances: ["p2", "p3"],
      votedFor: "p5",
      currentGameStatus: "playing"
    }
  ],
  currentGame: {
    gameNumber: 3,
    startTime: 1234567890,
    timeLimit: 300,
    gameSpecificData: {}
  },
  eliminatedPlayers: ["p4", "p7"],
  prizePool: 35000000000,
  history: []
}
```

---

## 🎨 UI/UX Design Philosophy

### Game Master Dashboard:
```
┌─────────────────────────────────────────────────────┐
│  🦑 SQUID GAME MASTER CONTROL                       │
│  Game 3/8: Marble Trade                   ⏱️ 04:32 │
├─────────────────────────────────────────────────────┤
│                                                      │
│  LIVE PLAYERS (6)                                   │
│  ┌──────┬──────┬──────┬──────┬──────┬──────┐      │
│  │Alice │ Bob  │Carol │David │Eve  │Frank │      │
│  │  ♥♥♥ │ ♥♥♥  │ ♥♥   │ ♥♥♥  │ ♥♥♥ │ ♥♥  │      │
│  │ 3500 │ 2800 │ 2100 │ 3200 │ 2600│ 1900│      │
│  │Playing│Ready│Done │Play.│Ready│Done │      │
│  └──────┴──────┴──────┴──────┴──────┴──────┘      │
│                                                      │
│  ELIMINATED (2): Grace, Henry                       │
│                                                      │
│  ACTIONS:                                           │
│  [Start Next Phase] [Announce] [Emergency Stop]    │
│                                                      │
│  VOTE BREAKDOWN (if voting phase):                  │
│  Alice → David    Bob → Eve    Carol → David       │
│  David → Carol    Eve → David  Frank → David       │
│                                                      │
└─────────────────────────────────────────────────────┘
```

### Player View:
```
┌─────────────────────────────────────────────────────┐
│  Player: ALICE                    Lives: ♥♥♥        │
│  Score: 3500                      Rank: #1          │
├─────────────────────────────────────────────────────┤
│                                                      │
│  GAME 3: MARBLE TRADE                               │
│  Time Remaining: 04:32                              │
│                                                      │
│  You are paired with: BOB                           │
│                                                      │
│  Your Marbles: ●●●●●●●●●● (10)                     │
│  Bob's Marbles: ●●●●●●●●●● (10)                    │
│                                                      │
│  ACTIONS:                                           │
│  [ Bet 1-3 Marbles ]  [ Share Equally ]           │
│  [ Challenge Bob ]    [ Form Alliance ]            │
│                                                      │
│  STATUS: Bob is thinking...                         │
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

## 🔒 Security & Fair Play

### Cheating Prevention:
1. **Server-side validation** - All actions validated on server
2. **Hidden information** - Players can't see others' screens
3. **Timed responses** - Auto-submit if time runs out
4. **Vote anonymity** - Only master sees who voted what
5. **No client-side game logic** - Results calculated on server

### Master Privileges:
- Can pause game (emergency)
- Can eliminate disruptive players
- Can extend timers if needed
- Can see all hidden information
- CANNOT change results/scores retroactively

---

## 🚀 Deployment Strategy

### Local Development:
```bash
npm install
npm start
# Server runs on localhost:3000
```

### ngrok Deployment:
```bash
npm start
# In another terminal:
ngrok http 3000

# Share ngrok URL with players:
# https://abc123.ngrok.io/register?session=xyz
```

### Player Access:
1. Game Master creates session
2. Master shares unique URL with players
3. Players register with names
4. Master starts when everyone ready
5. All players' browsers stay connected
6. Master's screen can be screen-shared for announcements

---

## 📊 Technical Requirements

### Server:
- Node.js 18+ 
- 512MB RAM minimum
- 1 CPU core
- Works on any OS (Mac, Windows, Linux)

### Clients:
- Modern browser (Chrome, Firefox, Safari, Edge)
- Stable internet connection
- No special software needed

### Network:
- Socket.io handles reconnections automatically
- Works over WiFi or cellular
- ~1-2 KB/sec per player (very light)

---

## ⚡ Performance Considerations

### Scalability:
- **Target:** 10 concurrent players per session
- **Memory:** ~50MB per session
- **CPU:** Minimal (event-driven)
- **Can run multiple sessions:** Yes, with different session IDs

### Optimization:
- State updates batched (max 10/sec per player)
- Only send changed data (delta updates)
- Compress large payloads
- Client-side rendering (server just sends data)

---

## 🎯 Success Metrics

### Must Pass Tests:
1. ✅ 10 players can join simultaneously
2. ✅ All players see updates within 500ms
3. ✅ No player can cheat/see hidden info
4. ✅ Game master has full control
5. ✅ Voting is anonymous to players
6. ✅ Eliminations are dramatic and clear
7. ✅ Game completes in 45-60 minutes
8. ✅ Reconnection works if player drops

---

## 🛠️ Implementation Phases

### Phase 1: Core Infrastructure (Day 1)
- ✅ Node.js server setup
- ✅ Socket.io connection
- ✅ Player registration
- ✅ Game Master dashboard basics
- ✅ Session management

### Phase 2: First 3 Games (Day 2)
- ✅ Game 1: Red Light Green Light
- ✅ Game 2: Voting System
- ✅ Game 3: Marble Trade
- ✅ Elimination mechanics
- ✅ Leaderboard

### Phase 3: Advanced Games (Day 3)
- ✅ Game 4: Glass Bridge
- ✅ Game 5: Secret Alliance
- ✅ Game 6: Auction
- ✅ Alliance system
- ✅ Immunity tokens

### Phase 4: Finale & Polish (Day 4)
- ✅ Game 7: Moral Dilemmas
- ✅ Game 8: Final Squid Battle
- ✅ Winner announcement
- ✅ Statistics & MVP awards
- ✅ UI polish & sound effects

---

## 📝 Next Steps

Once approved, I will:

1. **Create package.json** with dependencies
2. **Build Node.js server** with Socket.io
3. **Create player registration** page
4. **Build Game Master dashboard** with live updates
5. **Implement all 8 games** with full logic
6. **Add voting & alliance** mechanics
7. **Create dramatic announcements** system
8. **Write setup instructions** for ngrok deployment

**Estimated Development Time:** 2-3 days for full implementation

---

## 💬 Questions for You

Before I start building:

1. **Player count?** 4-6 optimal, or aiming for 8-10?
2. **Game length?** 45 min or can extend to 60+ min?
3. **Elimination pace?** Aggressive (2 per round) or gradual (1 per round)?
4. **Voice chat?** Include simple text chat or expect external voice (Zoom/Discord)?
5. **Persistent stats?** Save results to file or just in-memory for session?

---

## 🎯 Why This Design Works

✅ **True Multiplayer** - All players compete simultaneously  
✅ **Psychological** - Voting, alliances, betrayals  
✅ **Dramatic** - Eliminations, announcements, tension  
✅ **Fair** - Server-side validation, no cheating  
✅ **Scalable** - 4-10 players smoothly  
✅ **Simple Deployment** - Just ngrok tunnel  
✅ **No Database** - Session-based, clean restarts  
✅ **Game Master Control** - Facilitator has full power  

---

**Ready to build when you approve!** 🦑

*"Welcome to the real Squid Game. 456 billion won. Only one winner."*

○ △ □

