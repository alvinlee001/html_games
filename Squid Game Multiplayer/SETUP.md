# 🚀 Squid Game Multiplayer - Setup Instructions

## Quick Setup Guide (5 minutes)

---

## 📋 Prerequisites

### What You Need:
- ✅ **Node.js 18+** installed ([Download here](https://nodejs.org/))
- ✅ **Terminal/Command Prompt** access
- ✅ **ngrok** account (free) ([Sign up](https://ngrok.com/))
- ✅ **Modern web browser** (Chrome, Firefox, Safari, Edge)
- ✅ **Stable internet** connection

### Check Your Setup:
```bash
node --version    # Should show v18.0.0 or higher
npm --version     # Should show 9.0.0 or higher
```

---

## ⚡ Quick Start (Development)

### Step 1: Install Dependencies
```bash
cd "Squid Game Multiplayer"
npm install
```

### Step 2: Start Server
```bash
npm start
```

You should see:
```
🦑 Squid Game Server Running
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📡 Local:  http://localhost:3000
👤 Players: http://localhost:3000/register
🎮 Master:  http://localhost:3000/master
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Waiting for players to join...
```

### Step 3: Test Locally
1. Open **http://localhost:3000/master** (Game Master view)
2. Open **http://localhost:3000/register** in another tab (Player view)
3. Register a test player
4. Verify they appear in Master dashboard

✅ **If you see the player in Master view, setup works!**

---

## 🌐 Deploy with ngrok (For Remote Players)

### Step 1: Install ngrok
```bash
# Mac (using Homebrew)
brew install ngrok

# Or download from: https://ngrok.com/download
```

### Step 2: Sign Up & Get Auth Token
1. Go to https://ngrok.com/signup
2. Copy your authtoken from dashboard
3. Configure ngrok:
```bash
ngrok config add-authtoken YOUR_TOKEN_HERE
```

### Step 3: Start Your Game Server
```bash
npm start
```

### Step 4: Create ngrok Tunnel (in new terminal)
```bash
ngrok http 3000
```

You'll see:
```
Session Status                online
Account                       your@email.com
Version                       3.x.x
Region                        United States (us)
Latency                       -
Web Interface                 http://127.0.0.1:4040
Forwarding                    https://abc123.ngrok.io -> http://localhost:3000

Connections                   ttl     opn     rt1     rt5     p50     p90
                              0       0       0.00    0.00    0.00    0.00
```

### Step 5: Share URLs with Players
Copy the **https://abc123.ngrok.io** URL and share:

**For Game Master (you):**
```
https://abc123.ngrok.io/master
```

**For Players (your colleagues):**
```
https://abc123.ngrok.io/register
```

✅ **Players can now join from anywhere!**

---

## 🎮 Running a Game Session

### Pre-Game (5 minutes before):

1. **Start server:**
   ```bash
   npm start
   ```

2. **Start ngrok:**
   ```bash
   ngrok http 3000
   ```

3. **Open Master Dashboard:**
   - Go to: `https://YOUR_NGROK_URL/master`
   - You'll see empty player list
   - Session ID will be generated

4. **Share Player URL:**
   - Send to all players: `https://YOUR_NGROK_URL/register`
   - Or better: Create session and share direct link with session ID

### During Registration (5 minutes):

1. **Players join:**
   - They visit the URL
   - Enter their name
   - Click "Join Game"

2. **Master monitors:**
   - See players appear in real-time
   - Verify names are correct
   - Wait for minimum 4 players

3. **Start when ready:**
   - Click "Start Game" button
   - Game begins immediately

### During Game (45-60 minutes):

1. **Master controls flow:**
   - Progress through games
   - Announce eliminations
   - Monitor timer
   - Handle issues

2. **Players compete:**
   - Follow instructions on their screens
   - Vote when prompted
   - Stay connected

3. **Automated features:**
   - Timer counts down automatically
   - Leaderboard updates live
   - Eliminations processed automatically
   - Winner determined by system

### Post-Game:

1. **View statistics:**
   - Master sees complete game history
   - Individual player stats
   - MVP awards

2. **Play again?**
   - Click "New Game" to restart
   - Players rejoin with same URL
   - Fresh session begins

---

## 🔧 Troubleshooting

### Issue: "Cannot find module 'express'"
**Solution:**
```bash
npm install
```

### Issue: "Port 3000 already in use"
**Solution:**
```bash
# Kill process using port 3000
# Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Or change port in server.js:
const PORT = 3001;  // Use different port
```

### Issue: "ngrok tunnel not working"
**Solution:**
1. Check you're signed into ngrok
2. Verify authtoken is configured
3. Try different region:
   ```bash
   ngrok http 3000 --region us
   ```

### Issue: "Players can't connect"
**Solution:**
1. Verify ngrok tunnel is running
2. Check firewall isn't blocking
3. Ensure players use **https** URL (not http)
4. Try different browser

### Issue: "Game master screen not updating"
**Solution:**
1. Refresh browser
2. Check console for errors (F12)
3. Verify Socket.io connection
4. Restart server if needed

### Issue: "Player disconnected mid-game"
**Solution:**
- Game continues without them
- They can reconnect with same URL + player ID
- Master can manually eliminate if needed

---

## 📊 System Requirements

### Server (Your Machine):
- **CPU:** Any modern processor
- **RAM:** 2GB minimum
- **Disk:** 100MB free space
- **OS:** Windows, Mac, or Linux
- **Internet:** Stable connection (5+ Mbps upload)

### Players:
- **Device:** Computer, tablet, or phone
- **Browser:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Internet:** Stable connection (1+ Mbps)
- **No installation required**

---

## 🔒 Security Notes

### What's Safe:
- ✅ All game data is temporary (deleted after session)
- ✅ No personal information collected
- ✅ ngrok provides HTTPS encryption
- ✅ Session IDs are randomly generated

### What to Know:
- ⚠️ Free ngrok URLs are temporary (change each time)
- ⚠️ Anyone with URL can join (share carefully)
- ⚠️ Game master has full control (trust your facilitator)

### Best Practices:
- 🔐 Don't share ngrok URL publicly
- 🔐 Start new session for each game
- 🔐 Close server when done
- 🔐 Use password protection (if needed - see advanced setup)

---

## 🎯 Testing Checklist

Before your real game session:

- [ ] Server starts without errors
- [ ] ngrok tunnel works
- [ ] Master dashboard loads
- [ ] Player registration works
- [ ] Multiple players can join
- [ ] Game 1 starts correctly
- [ ] Voting system works
- [ ] Eliminations process correctly
- [ ] Leaderboard updates
- [ ] Timer counts down
- [ ] Winner announcement works

**Run through at least Game 1-2 with test players!**

---

## 📞 Emergency Procedures

### If Server Crashes:
1. Note current game state
2. Restart server: `npm start`
3. Players reconnect to same URL
4. Game master restarts from last game

### If ngrok Disconnects:
1. Restart ngrok: `ngrok http 3000`
2. **URL will change!**
3. Send new URL to all players
4. They rejoin with new URL

### If You Need to Pause:
- Game master can pause anytime
- Tell players to stay on page
- Resume when ready

### If Player is Disruptive:
- Game master can force-eliminate
- Player's connection can be blocked
- Continue game without them

---

## 🎓 Advanced Configuration

### Custom Port:
```javascript
// In server.js, change:
const PORT = process.env.PORT || 3000;
// To:
const PORT = process.env.PORT || 8080;
```

### Password Protection:
```javascript
// Add to server.js:
const MASTER_PASSWORD = "squidgame2026";
// Require password for master dashboard access
```

### Custom Session Duration:
```javascript
// In server.js:
const GAME_DURATION = 60 * 60 * 1000; // 60 minutes
```

### Enable Logging:
```bash
# Set environment variable:
DEBUG=squid:* npm start
```

---

## 📚 File Checklist

After setup, you should have:
```
Squid Game Multiplayer/
├── node_modules/          ✓ (auto-generated)
├── public/                ✓
│   ├── index.html        ✓
│   ├── register.html     ✓
│   ├── player.html       ✓
│   ├── master.html       ✓
│   ├── css/              ✓
│   └── js/               ✓
├── server.js             ✓
├── package.json          ✓
├── package-lock.json     ✓ (auto-generated)
└── README.md             ✓
```

---

## 🎉 You're Ready!

Once you see:
```
✅ npm install successful
✅ npm start runs without errors
✅ ngrok tunnel created
✅ Master dashboard accessible
✅ Test player can join
```

**You're ready to run your Squid Game session!** 🦑

---

## 💡 Pro Tips

### For Best Experience:
1. **Test first** - Do a full run-through before real event
2. **Check internet** - Ensure stable connection
3. **Close other apps** - Reduce CPU/bandwidth usage
4. **Have backup** - Keep ngrok commands handy
5. **Screen share master** - Show eliminations dramatically
6. **Use headphones** - Reduce audio feedback if on call
7. **Prepare speech** - Have opening/closing remarks ready

### For Smooth Facilitation:
1. Start server 10 minutes early
2. Have player URL ready to paste
3. Do roll call in master dashboard
4. Explain rules clearly before starting
5. Keep energy high during eliminations
6. Have backup plans for technical issues

---

## 📞 Support

### Common Questions:

**Q: Do players need to install anything?**
A: No! Just a web browser.

**Q: Can players join from phones?**
A: Yes! Works on any device with browser.

**Q: Does it work without internet?**
A: No, need internet for real-time updates.

**Q: How many players can join?**
A: Optimal: 6-8. Maximum: 10.

**Q: Can we play multiple sessions?**
A: Yes! Just restart server for fresh session.

**Q: Is player data saved?**
A: No, everything is session-based and temporary.

---

**Ready to host the ultimate Squid Game experience!** 🎮

*"456 billion won awaits..."*

○ △ □

