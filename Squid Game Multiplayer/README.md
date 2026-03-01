# 🦑 Squid Game Multiplayer

## Real-Time Team Competition Game for 22 Players

A **corporate-friendly multiplayer implementation** of Squid Game where 22 players compete in teams and individual challenges. Performance-based elimination (no voting out colleagues!), collaborative games, and multiple winners. One game master controls the flow while players battle for ₩45.6 billion won.

---

## ✨ What Makes This Special

### 🎭 Corporate-Friendly Team Competition
- **22 players compete simultaneously**
- **Performance-based elimination** (no voting people out!)
- **Lives system** (3 lives each, gradual elimination)
- **Team challenges** (Tug of War, pairs, teams)
- **Multiple winners** (winning teams, not just 1 person)
- **Collaborative gameplay** (help teammates)
- **Office-appropriate** (no harsh social dynamics)

### 🌐 Real Multiplayer
- **22 players + 1 game master**
- **Game Master dashboard** - Control everything in real-time
- **Live updates** - See actions as they happen
- **Fair competition** - Performance-based, objective
- **Dramatic reveals** - Eliminations broadcast to all

### 📱 Easy Access
- **No installation** - Players just open a URL
- **Works on any device** - Phone, tablet, computer
- **Simple setup** - Node.js + ngrok
- **5 minute deploy** - Ready in minutes

---

## 🎮 The 6 Games (Revised for 22 Players!)

| # | Game | Type | Duration | Mechanism |
|---|------|------|----------|-----------|
| 1 | **Red Light, Green Light** | Individual Race | 3 min | Top 15 safe, bottom 7 in danger |
| 2 | **Tug of War** | Team Battle | 5 min | Losing team loses lives |
| 3 | **Honeycomb Pairs** | Partner Co-op | 5 min | Work together or fail together |
| 4 | **Glass Bridge** | Voluntary Risk | 7 min | Choose order, path-finding |
| 5 | **Marbles Score** | Individual Skill | 5 min | Performance-based |
| 6 | **Final Championship** | Team Finale | 10 min | Multiple winning teams! |

**Total Duration:** 40-50 minutes

**Key Change:** ✅ **No voting out specific people** - performance-based elimination only!

---

## 🏗️ Architecture

```
Game Master Dashboard (Screen Shared)
         ↓
    Node.js Server (Your Computer)
         ↓
    ngrok Tunnel (Public URL)
         ↓
    Players (Their Devices)
```

### Technology:
- **Backend:** Node.js + Express + Socket.io
- **Frontend:** HTML5 + CSS3 + Vanilla JavaScript
- **Real-Time:** WebSocket connections
- **Deployment:** ngrok tunnel
- **Storage:** In-memory (no database)

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Server
```bash
npm start
```

### 3. Start ngrok (in another terminal)
```bash
ngrok http 3000
```

### 4. Share URLs
- **Game Master:** `https://YOUR_NGROK_URL/master`
- **Players:** `https://YOUR_NGROK_URL/register`

### 5. Play!
- Players register with names
- Master starts when 4+ players ready
- Play through 8 games
- Winner announced at end!

**Full setup guide:** [SETUP.md](SETUP.md)

---

## 📋 Documentation

- **[ARCHITECTURE.md](ARCHITECTURE.md)** - Complete technical specification
- **[GAME_FLOW.md](GAME_FLOW.md)** - Detailed game mechanics & flow
- **[SETUP.md](SETUP.md)** - Installation & deployment guide
- **[README.md](README.md)** - This file

---

## 🎯 System Requirements

### Server (Game Master):
- Node.js 18+
- 4GB RAM (for 22 players)
- Stable internet (10+ Mbps upload)
- Any OS (Windows/Mac/Linux)

### Players (22 people):
- Modern web browser
- Any device (phone/tablet/computer)
- Stable internet (1+ Mbps)
- **No installation needed**

---

## 🎮 Game Features

### For Players:
✅ Personal view with live updates
✅ See own score, lives, and status
✅ Compete individually and in teams
✅ No voting required (performance-based)
✅ Collaborate with teammates
✅ Multiple chances (3 lives system)
✅ Fair and objective competition

### For Game Master:
✅ See all 22 players in real-time
✅ Control game flow
✅ Track lives and scores
✅ Form teams automatically
✅ Make announcements
✅ Handle eliminations fairly
✅ Award multiple winners

---

## 💡 Why This Works

### Compared to Original Single-Player:
| Feature | Original | Multiplayer (Revised) |
|---------|----------|----------------------|
| Players | 1 | **22** |
| Social | None | **High** |
| Competition | None | **Team-based** |
| Replay Value | Low | **Very High** |
| Duration | 20 min | 40-50 min |
| Team Building | No | **Yes!** |
| Voting | No | **No** (office-safe!) |
| Elimination | Random | **Performance-based** |
| Winners | 1 | **Multiple teams** |

### Key Innovations:
🤝 **Team challenges** - Tug of war, pair cooperation  
❤️ **Lives system** - 3 lives, gradual elimination  
🎯 **Performance-based** - Fair, objective competition  
👥 **22 players** - Perfect for team events  
🏆 **Multiple winners** - Winning teams, not just 1 person  
✅ **Office-appropriate** - No voting colleagues out!  

---

## 📊 Session Flow

```
00:00 - Lobby: 22 players join
00:05 - Game 1: Red Light Green Light (individual)
00:08 - Game 2: Tug of War (2 teams of 11)
00:13 - Quick Break
00:15 - Game 3: Honeycomb (11 pairs)
00:20 - Game 4: Glass Bridge (voluntary order)
00:27 - Game 5: Marbles (individual scoring)
00:32 - Form Final Teams
00:35 - Game 6: Team Championship
00:45 - Awards & Celebration (multiple winners!)

Total: ~50 minutes
Players: 22 → typically 12-15 survive to finals
Elimination: Gradual via lives system (fair & objective)
```

---

## 🎨 Screenshots (Planned)

### Game Master Dashboard:
- Live player grid with lives & scores
- Current game status
- Vote breakdown
- Control buttons
- Elimination announcements

### Player View:
- Personal game interface
- Live leaderboard
- Voting screen
- Alliance formation
- Dramatic animations

---

## 🔧 Development Status

**Current Phase:** ✅ **Complete Specification Ready**

**Ready to Build:**
- [x] Architecture designed
- [x] Game flow documented
- [x] Technical specs complete
- [x] Setup instructions written
- [ ] **Implementation** (awaiting approval)

**Estimated Build Time:** 2-3 days for full implementation

---

## 💭 Questions Answered

**Q: How is this different from the single-player version?**  
A: Completely rebuilt for true multiplayer with voting, alliances, and player-vs-player psychology. Not a modification - a ground-up redesign.

**Q: Can players cheat?**  
A: No - all game logic runs on server. Players can't see hidden information or modify results.

**Q: What if a player disconnects?**  
A: Game continues. They can reconnect with same URL. If gone >2 min, auto-eliminated.

**Q: Do we need a database?**  
A: No! All data is in-memory and session-based. Clean restart between games.

**Q: Can we customize games?**  
A: Yes! All game parameters are configurable in code. Add/remove games easily.

**Q: How many sessions can run simultaneously?**  
A: Multiple sessions with different session IDs. Each runs independently.

---

## 🎉 Current Status

### ✅ Completed:
- Complete architectural design
- Detailed game mechanics
- Technical specifications
- Setup documentation
- Game flow diagrams

### 🔄 Next Steps:
1. **Await your approval** on design
2. Answer any questions about games
3. Begin implementation:
   - Build Node.js server
   - Create player & master interfaces
   - Implement all 8 games
   - Add voting & alliance systems
   - Polish UI/UX
   - Test with multiple players

---

## 🚦 Ready to Build

**The complete specification is ready!**

This is a **fully-designed multiplayer system** that delivers true Squid Game psychological gameplay with:
- ✅ Real player competition
- ✅ Democratic voting
- ✅ Alliance & betrayal mechanics
- ✅ 8 diverse psychological games
- ✅ Game master control
- ✅ Easy ngrok deployment
- ✅ No database needed
- ✅ Works for remote teams

**Approve the design and I'll start building immediately!** 🦑

---

## 💬 Design Confirmed

**Revised for 22-player corporate team:**

1. ✅ **Player count:** 22 players + 1 game master
2. ✅ **Game duration:** 40-50 minutes (perfect for lunch/event)
3. ✅ **Elimination:** Performance-based, lives system (NO voting people out!)
4. ✅ **Style:** Team-focused, collaborative, multiple winners
5. ✅ **Atmosphere:** Fun, inclusive, office-appropriate

**This design is corporate-friendly and team-building focused!**

---

*"456 billion won. 8 games. Only one winner. Let the games begin..."*

○ △ □

