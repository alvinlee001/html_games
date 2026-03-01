# 🎮 Squid Game Multiplayer - Game Flow Diagram

## Complete Session Flow (45-60 minutes)

```
┌─────────────────────────────────────────────────────────────────┐
│                     SESSION START                                │
│                                                                   │
│  Game Master creates session → Gets unique URL                   │
│  Shares URL with players → Players register with names           │
│  Master sees player list growing → Starts when 4+ ready         │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  GAME 1: RED LIGHT, GREEN LIGHT (3 min)                         │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  TYPE: Skill-based warm-up                                       │
│                                                                   │
│  MECHANICS:                                                       │
│  • All players see same light (Green/Red)                        │
│  • Click to move when GREEN                                      │
│  • Progress bar: 0% → 100%                                       │
│  • First to finish gets IMMUNITY TOKEN                           │
│  • Last 3 to finish are MARKED (vulnerable)                      │
│                                                                   │
│  OUTCOME:                                                         │
│  ✓ Winner: Gets immunity for next vote                          │
│  ⚠ Last 3: Marked as vulnerable                                 │
│  📊 All players ranked by completion time                        │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  GAME 2: DEMOCRATIC ELIMINATION VOTE (5 min)                    │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  TYPE: Pure psychological - First eliminations                   │
│                                                                   │
│  PHASE 1: Discussion (2 min)                                     │
│  • Players see who's marked from Game 1                          │
│  • Text chat to form alliances/negotiate                         │
│  • Campaign for who should be eliminated                         │
│                                                                   │
│  PHASE 2: Anonymous Voting (1 min)                               │
│  • Each player votes to eliminate 1 person                       │
│  • Players with immunity can't be voted out                      │
│  • Votes are anonymous to players                                │
│  • Game Master sees all votes                                    │
│                                                                   │
│  PHASE 3: Dramatic Reveal (2 min)                                │
│  • Votes counted on master screen                                │
│  • Top 2 vote-getters are ELIMINATED                            │
│  • Elimination announcement to all                               │
│  • Prize pool divided among survivors                            │
│                                                                   │
│  OUTCOME:                                                         │
│  💀 2 PLAYERS ELIMINATED                                         │
│  💰 Prize pool: ₩5B → ₩7.6B per survivor                        │
│  🎯 Remaining: 6-8 players                                       │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  GAME 3: MARBLE TRADE - PARTNER BETRAYAL (5 min)                │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  TYPE: Trust vs. Greed                                           │
│                                                                   │
│  SETUP:                                                           │
│  • Players randomly paired                                        │
│  • Each player has 10 marbles                                    │
│                                                                   │
│  CHOICES (simultaneous, hidden):                                 │
│  ┌──────────────────────────────────────────┐                   │
│  │ Option A: SHARE (both keep 10 marbles)   │                   │
│  │ Option B: STEAL (win all 20 marbles)     │                   │
│  │ Option C: COOPERATE (both get 15 marbles)│                   │
│  └──────────────────────────────────────────┘                   │
│                                                                   │
│  OUTCOMES:                                                        │
│  • Both SHARE → Both keep 10 (neutral)                          │
│  • Both STEAL → Both lose 5 (punishment)                        │
│  • One STEAL, One SHARE → Stealer gets 15, Sharer gets 5       │
│  • Both COOPERATE → Both get 15 (best outcome)                 │
│                                                                   │
│  CONSEQUENCES:                                                    │
│  • 0-5 marbles → VULNERABLE (next vote)                         │
│  • 15+ marbles → IMMUNITY (next vote)                           │
│  • 10 marbles → Safe                                             │
│                                                                   │
│  PSYCHOLOGICAL:                                                   │
│  💭 "Do I trust my partner?"                                     │
│  💭 "Will they betray me?"                                       │
│  💭 "Safe play or go for immunity?"                              │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  INTERMISSION: VOTE ROUND #2 (3 min)                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  • Vote out 1 player (those with <6 marbles are vulnerable)     │
│  • Quick vote, dramatic elimination                              │
│  💀 1 PLAYER ELIMINATED → 5-7 players remain                    │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  GAME 4: GLASS BRIDGE ORDER (5 min)                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  TYPE: Risk vs. Reward positioning                               │
│                                                                   │
│  SETUP:                                                           │
│  • 18 glass panels (9 pairs)                                     │
│  • Each pair: 1 safe, 1 breaks                                   │
│  • Players choose crossing order (1st, 2nd, 3rd, etc.)          │
│                                                                   │
│  MECHANICS:                                                       │
│  ┌─────────────────────────────────────────┐                    │
│  │ Position 1-3: High risk, high reward    │                    │
│  │ • 50% chance per step                   │                    │
│  │ • Clearing path for others              │                    │
│  │ • Bonus: +2000 points if survive        │                    │
│  │                                          │                    │
│  │ Position 4-6: Medium risk               │                    │
│  │ • Path partially cleared                │                    │
│  │ • Bonus: +1000 points                   │                    │
│  │                                          │                    │
│  │ Position 7+: Low risk, low reward       │                    │
│  │ • Path mostly cleared                   │                    │
│  │ • No bonus                              │                    │
│  │ • BUT: Might run out of time!           │                    │
│  └─────────────────────────────────────────┘                    │
│                                                                   │
│  OUTCOME:                                                         │
│  • Players who fall lose 1 LIFE                                  │
│  • Early survivors get big bonus                                 │
│  • Creates natural teams (early vs. late crossers)              │
│                                                                   │
│  PSYCHOLOGICAL:                                                   │
│  💭 "Do I sacrifice for the team?"                               │
│  💭 "Or let others take the risk?"                               │
│  💭 "Is the bonus worth my life?"                                │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  GAME 5: SECRET ALLIANCE (7 min)                                │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  TYPE: Hidden traitor, group psychology                          │
│                                                                   │
│  PHASE 1: Alliance Formation (2 min)                             │
│  • Players form 2-3 person secret alliances                      │
│  • Alliances are hidden from others                              │
│  • Game Master secretly assigns 1 TRAITOR                        │
│                                                                   │
│  PHASE 2: Team Challenge (3 min)                                 │
│  • Alliance members answer questions together                    │
│  • Correct answers = points for whole alliance                   │
│  • But: Traitor can sabotage answers secretly                    │
│                                                                   │
│  PHASE 3: Traitor Hunt (2 min)                                   │
│  • Alliances suspect traitor                                     │
│  • Vote to eliminate suspected traitor                           │
│  • If correct: Traitor out, alliance safe                        │
│  • If wrong: Innocent eliminated, traitor wins double           │
│                                                                   │
│  OUTCOMES:                                                        │
│  ✓ Traitor caught → Alliance gets bonus                         │
│  ✗ Wrong person → Traitor gets massive bonus                    │
│  💀 1-2 PLAYERS ELIMINATED                                       │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  GAME 6: RESOURCE AUCTION (5 min)                               │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  TYPE: Economic warfare                                          │
│                                                                   │
│  AUCTION ITEMS:                                                   │
│  ┌──────────────────────────────────────────┐                   │
│  │ 1. Immunity (next vote)                  │                   │
│  │ 2. Extra Vote Power (vote counts x2)     │                   │
│  │ 3. See Others' Votes                     │                   │
│  │ 4. Force Player into Danger Zone         │                   │
│  │ 5. Steal Someone's Immunity              │                   │
│  └──────────────────────────────────────────┘                   │
│                                                                   │
│  CURRENCY: LIVES                                                  │
│  • Players bid their lives                                       │
│  • Blind bidding (simultaneous)                                  │
│  • Highest bid wins item                                         │
│  • Can go negative (debt = vulnerable)                           │
│                                                                   │
│  STRATEGY:                                                        │
│  💭 "Bid everything for immunity?"                               │
│  💭 "Save lives for later?"                                      │
│  💭 "Target rivals aggressively?"                                │
│  💭 "Defensive or offensive play?"                               │
│                                                                   │
│  OUTCOME:                                                         │
│  • Power dynamics shift dramatically                             │
│  • Players with negative lives are vulnerable                    │
│  • Strategic players gain huge advantages                        │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  INTERMISSION: BRUTAL VOTE #3 (3 min)                           │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  • Vote out 1-2 players                                          │
│  • Those with negative lives or in debt are very vulnerable     │
│  • Down to FINAL 3-4 PLAYERS                                     │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  GAME 7: MORAL DILEMMA SEQUENCE (7 min)                         │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  TYPE: Ethical choices with consequences                         │
│                                                                   │
│  5 DILEMMAS (players vote on each):                              │
│                                                                   │
│  Dilemma 1: THE SACRIFICE                                        │
│  "Eliminate 1 player now, or everyone loses 1 life"             │
│  → Majority vote decides                                         │
│                                                                   │
│  Dilemma 2: THE GIFT                                             │
│  "Give your immunity to another player for +3000 points"        │
│  → Individual choice                                             │
│                                                                   │
│  Dilemma 3: PUBLIC VS. PRIVATE                                   │
│  "Vote publicly (counts x2) or anonymously (counts x1)"         │
│  → Individual choice, affects next vote                          │
│                                                                   │
│  Dilemma 4: THE TAKE                                             │
│  "Steal 1 life from another player for yourself"                │
│  → Everyone chooses target simultaneously                        │
│                                                                   │
│  Dilemma 5: THE FINAL TEST                                       │
│  "Vote to eliminate someone OR everyone loses points"           │
│  → Group decision under pressure                                 │
│                                                                   │
│  OUTCOMES:                                                        │
│  • Moral choices affect reputation                               │
│  • Alliances broken by betrayals                                │
│  • Power shifts based on sacrifices                             │
│  💀 Possibly 0-1 elimination depending on votes                  │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  GAME 8: FINAL SQUID GAME (Top 3 players, 8 min)                │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  TYPE: Head-to-head finale                                       │
│                                                                   │
│  ROUND 1: Speed Challenge (2 min)                                │
│  • Quick reflex game                                             │
│  • Winner gets offensive position                                │
│                                                                   │
│  ROUND 2: Strategy Battle (3 min)                                │
│  • Navigate squid diagram                                        │
│  • Offense vs. Defense                                           │
│  • Rock-paper-scissors elements                                  │
│                                                                   │
│  ROUND 3: Final Showdown (3 min)                                 │
│  • Last 2 players standing                                       │
│  • Combination of all previous mechanics                         │
│  • Winner takes all                                              │
│                                                                   │
│  OUTCOME:                                                         │
│  🏆 1ST PLACE: ₩45.6 BILLION + WINNER TITLE                     │
│  🥈 2ND PLACE: ₩10 BILLION + RUNNER-UP                          │
│  🥉 3RD PLACE: ₩3 BILLION + BRONZE                              │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    FINALE & AWARDS (5 min)                        │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                                   │
│  🏆 WINNER ANNOUNCEMENT                                          │
│  • Dramatic reveal on all screens                                │
│  • Prize breakdown                                                │
│  • Final statistics                                               │
│                                                                   │
│  🏅 SPECIAL AWARDS                                               │
│  • Most Betrayals                                                 │
│  • Most Trusted                                                   │
│  • Strategic Mastermind                                           │
│  • Luckiest Player                                                │
│  • Most Eliminated (eliminated players vote)                     │
│                                                                   │
│  📊 SESSION STATS                                                │
│  • Total eliminations: X                                         │
│  • Biggest betrayal: Player Y betrayed Player Z                  │
│  • Most votes received: Player A                                 │
│  • Alliance stats                                                 │
│  • Each player's journey summary                                 │
│                                                                   │
│  🔄 PLAY AGAIN?                                                  │
│  • Option to restart with same players                           │
│  • New session ID generated                                      │
│  • All stats reset                                                │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📊 Player Experience Timeline

```
TIME  │ PHASE           │ EMOTION            │ PLAYERS REMAINING
──────┼─────────────────┼────────────────────┼──────────────────
0:00  │ Lobby           │ Excitement         │ 8-10
0:05  │ Game 1 Start    │ Nervous energy     │ 8-10
0:08  │ First Vote      │ Anxiety            │ 8-10
0:13  │ 1st Elimination │ Shock, relief      │ 6-8
0:18  │ Marble Trade    │ Paranoia, trust    │ 6-8
0:23  │ 2nd Elimination │ Tension rising     │ 5-7
0:28  │ Glass Bridge    │ Risk assessment    │ 5-7
0:33  │ Secret Alliance │ Deception          │ 4-6
0:40  │ Auction         │ Strategic thinking │ 3-5
0:45  │ 3rd Elimination │ High stakes        │ 3-4
0:50  │ Moral Dilemmas  │ Ethical pressure   │ 3-4
0:57  │ Final 3         │ Desperation        │ 3
1:00  │ Finale          │ All-or-nothing     │ 2
1:05  │ Winner!         │ Celebration/Loss   │ 1
```

---

## 🎭 Dramatic Moments Design

### Elimination Reveals:
```
Screen goes dark → 
Masked guard appears (□) → 
"The votes have been counted..." → 
Pause (3 seconds) → 
"Player [NAME]..." → 
Pause (2 seconds) → 
"You have been eliminated." → 
[GUNSHOT SOUND EFFECT] → 
Player's screen turns red → 
Prize pool update for survivors
```

### Betrayal Reveals:
```
"In the Marble Trade..." →
"Player [A] chose to STEAL" →
"While Player [B] chose to SHARE" →
"Player [A] wins all marbles" →
Show both players' shocked faces (if video) →
Leaderboard updates
```

### Alliance Discoveries:
```
"A secret alliance was formed..." →
"Between Players [X], [Y], and [Z]" →
"But one of them was a TRAITOR" →
Dramatic pause →
"The traitor was... [NAME]!" →
Reveal their sabotage actions
```

---

## 💻 Technical Implementation Notes

### State Synchronization:
- Game Master dashboard updates every 500ms
- Player screens update on state change only
- Votes encrypted until reveal
- Actions validated server-side

### Reconnection Handling:
- Players can reconnect with session ID + player ID
- Catch up to current game state automatically
- Master notified of disconnections
- Auto-eliminate if disconnect >2 minutes

### Fair Play:
- All random events (glass bridge, etc.) generated server-side
- Player actions timestamped
- Vote tampering impossible
- Master can audit all actions post-game

---

**This is the complete game flow! Ready to implement when you approve.** 🦑

*"Let the games begin..."*

○ △ □

