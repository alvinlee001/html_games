# YoRHa Memory Recovery Protocol

A NieR: Automata themed puzzle game for team building and fun events.

## 🎮 Game Overview

Players take on the role of YoRHa Unit NO.9, an android with corrupted memory banks. They have **60 minutes** to restore all memory sectors by solving puzzles based on NieR: Automata lore, philosophy, and gameplay elements.

## ⏱️ Duration
- **Target Time**: 45-60 minutes
- **Timer**: 60 minutes countdown
- **Difficulty**: Medium (requires some NieR: Automata knowledge or good puzzle-solving skills)

## 🧩 Puzzle Modules

### Module 1: Philosophy Memory Bank
- **Type**: Quote completion
- **Answer**: "continue"
- **Hint**: The iconic phrase "This cannot continue" repeated by machine lifeforms

### Module 2: Combat Log Reconstruction
- **Type**: Sequence ordering
- **Answer**: BEACD (City → Desert → Copied City → Forest → Tower)
- **Hint**: Follow the geographical and narrative progression

### Module 3: Pod Program Decoder
- **Type**: Binary to ASCII conversion
- **Answer**: LASER
- **Hint**: Each 8-bit sequence represents one ASCII character

### Module 4: Machine Lifeform Communication
- **Type**: Quote completion
- **Answer**: "gods"
- **Hint**: "We become as gods become" - a key theme and achievement

### Module 5: Ending Sequence Recovery
- **Type**: Multiple choice / game knowledge
- **Answer**: E (Ending E - The End of YoRHa)
- **Hint**: The ending where you sacrifice your save data to help others

## 🎨 Design Features

### Visual Aesthetic
- Monochromatic color scheme (beige/brown tones like NieR: Automata)
- Scanline effects for retro-futuristic look
- Glitch effects for corrupted memory feel
- Clean, minimalist UI inspired by the game's interface

### Interactive Elements
- Pod 042 provides hints and commentary
- Typing animations for immersion
- Progress bar showing module completion
- System status updates
- Multiple ending choices

### Special Features
- **Konami Code Easter Egg**: Try the classic code for a surprise!
- **Dynamic Timer**: Changes color when time is critical
- **Pod Support System**: Helpful messages from your support unit
- **Philosophical Choices**: Final decision affects the ending message

## 🎯 Learning Outcomes

Players will:
- Solve logic and pattern recognition puzzles
- Work with binary/ASCII conversion
- Experience narrative-driven gameplay
- Make meaningful choices
- Appreciate NieR: Automata's themes

## 🎭 Multiplayer Suggestions

### Team Mode (Recommended)
- **Team Size**: 2-4 people
- **Setup**: One person controls the interface, others help solve puzzles
- **Communication**: Discuss quotes, lore, and puzzle solutions together
- **Benefit**: Encourages teamwork and shared knowledge

### Competitive Mode
- Multiple teams race to complete all modules
- First team to finish wins
- Compare completion times

### Expert/Novice Pairing
- Pair NieR: Automata fans with newcomers
- Fans provide lore context, newcomers bring fresh perspectives

## 📝 Facilitator Notes

### Pre-Game Setup
1. Open `index.html` in a web browser
2. Test that all modules work correctly
3. Prepare hint cards if needed for non-fans

### During the Game
- Monitor timer and provide time warnings if needed
- Offer hints after 3-5 minutes on a puzzle
- Encourage teamwork and discussion

### Post-Game Discussion
- Ask which module was most challenging
- Discuss the philosophical themes
- Share favorite moments from NieR: Automata

## 🔧 Technical Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No internet connection required (all assets are local)
- Works on desktop, tablet, and mobile devices

## 🎨 Optional Enhancements

### Background Music (Manual Setup)
Consider playing these NieR: Automata tracks in the background:
- "City Ruins (Rays of Light)" - During gameplay
- "Weight of the World (End of YoRHa)" - During victory screen

### Images to Add
You can add placeholder images for enhanced immersion:

1. **Header Logo** (optional): YoRHa emblem
   - Add: `<img src="yorha-logo.png" alt="YoRHa">` in header
   - Dimensions: 200x200px transparent PNG

2. **Pod 042 Icon** (optional): Pod image
   - Replace the `◈` symbol in `.pod-icon` with an image
   - Dimensions: 64x64px transparent PNG

3. **Module Background Images** (optional):
   - City Ruins for Module 1
   - Desert for Module 2
   - Bunker interface for Module 3
   - Forest for Module 4
   - Ark/Tower for Module 5
   - Add as background-image in CSS

4. **Victory Screen Background** (optional):
   - Ending E artwork
   - Fade it with opacity: 0.1 so text remains readable

**Where to find images**: Official NieR: Automata press kit, fan art (with permission), or screenshots from the game

### Sound Effects (Manual Setup)
Add these audio files and uncomment the audio lines in `script.js`:
- `success.mp3` - Module completion sound
- `error.mp3` - Wrong answer sound
- `alert.mp3` - Time warning sound

## 🐛 Troubleshooting

**Timer not starting**: Refresh the page and click "INITIATE RECOVERY PROTOCOL"

**Answers not accepting**: Check for typos (answers are case-insensitive but spelling matters)

**Styling issues**: Ensure `style.css` is in the same folder as `index.html`

**JavaScript errors**: Ensure `script.js` is in the same folder and check browser console

## 📖 Answer Key (For Facilitators)

| Module | Answer | Type |
|--------|--------|------|
| 1 | continue | Text |
| 2 | BEACD | Sequence |
| 3 | LASER | Binary decode |
| 4 | gods | Quote completion |
| 5 | E | Letter selection |

## 🎮 Credits

**Inspired by**: NieR: Automata by PlatinumGames & Square Enix
**Game Design**: YoRHa Memory Recovery Protocol
**Themes**: Philosophy, consciousness, sacrifice, and the meaning of existence

---

**Glory to mankind.** 🤖

