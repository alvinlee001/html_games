# Image Placeholders Guide - YoRHa Memory Recovery

## 📸 Optional Images to Enhance the Experience

While the game is fully functional without images, you can add these placeholders for enhanced immersion. All images should match the NieR: Automata aesthetic (monochromatic, beige/sepia tones).

---

## 🎨 Image Specifications

### 1. YoRHa Logo (Header)
**Location**: Header section
**Filename**: `yorha-logo.png`
**Dimensions**: 200x200px
**Format**: PNG with transparency
**Style**: YoRHa emblem (white/beige on transparent background)
**Usage**: Branding and atmosphere

**How to add**:
```html
<!-- In index.html, inside <header>, add: -->
<img src="yorha-logo.png" alt="YoRHa" class="header-logo">
```

**CSS** (add to style.css):
```css
.header-logo {
    width: 80px;
    height: 80px;
    opacity: 0.8;
    filter: drop-shadow(0 0 10px var(--accent));
}
```

---

### 2. Pod 042 Icon
**Location**: Pod support display (bottom right)
**Filename**: `pod-042.png`
**Dimensions**: 64x64px
**Format**: PNG with transparency
**Style**: Simplified Pod 042 side view
**Usage**: Visual identification for helper messages

**How to add**:
```html
<!-- Replace the ◈ symbol in index.html with: -->
<img src="pod-042.png" alt="Pod 042" class="pod-icon-img">
```

**CSS** (modify in style.css):
```css
.pod-icon-img {
    width: 48px;
    height: 48px;
    margin: 0 auto;
    display: block;
}
```

---

### 3. Module Background Images (Optional)

#### Module 1: City Ruins
**Filename**: `bg-city-ruins.jpg`
**Dimensions**: 1920x1080px
**Style**: Blurred, desaturated City Ruins screenshot
**Opacity**: 0.05 (very faint)

#### Module 2: Desert Zone
**Filename**: `bg-desert.jpg`
**Dimensions**: 1920x1080px
**Style**: Blurred desert landscape
**Opacity**: 0.05

#### Module 3: Bunker Interface
**Filename**: `bg-bunker.jpg`
**Dimensions**: 1920x1080px
**Style**: Terminal/computer interface
**Opacity**: 0.05

#### Module 4: Forest Kingdom
**Filename**: `bg-forest.jpg`
**Dimensions**: 1920x1080px
**Style**: Blurred forest scene
**Opacity**: 0.05

#### Module 5: The Tower/Ark
**Filename**: `bg-tower.jpg`
**Dimensions**: 1920x1080px
**Style**: Tower or ending scene
**Opacity**: 0.05

**How to add** (in style.css):
```css
#module-1 {
    background-image: url('bg-city-ruins.jpg');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
}

#module-1::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(10, 10, 10, 0.95);
    z-index: -1;
}
```

---

### 4. Victory Screen Background
**Filename**: `ending-e-artwork.jpg`
**Dimensions**: 1920x1080px
**Style**: Ending E artwork or hands holding together image
**Opacity**: 0.1 (very faint)
**Usage**: Emotional backdrop for completion

**How to add** (in style.css):
```css
#victory {
    background-image: url('ending-e-artwork.jpg');
    background-size: cover;
    background-position: center;
    position: relative;
}

#victory::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(10, 10, 10, 0.9);
    z-index: -1;
}
```

---

### 5. Loading/Glitch Effects (Advanced)
**Filename**: `glitch-texture.png`
**Dimensions**: 512x512px (tileable)
**Style**: Scanline/static texture
**Usage**: Overlay for enhanced glitch effects

---

## 🎨 Where to Source Images

### Official Sources
- **NieR: Automata Press Kit**: Official artwork and logos
- **Square Enix Media**: Press materials
- **Steam Store Page**: Game screenshots

### Fan Art (With Permission)
- **DeviantArt**: Search "NieR Automata minimalist"
- **ArtStation**: Professional fan art
- Always credit artists and ask permission!

### DIY Options
- **Screenshots**: Play the game and take screenshots
- **Blur Tool**: Apply heavy blur for backgrounds (reduces detail = fair use)
- **Vector Art**: Create simplified versions in Illustrator/Inkscape
- **Icon Fonts**: Use geometric shapes to create pod icon

### Free Alternatives
- **Unsplash/Pexels**: Generic sci-fi textures
- **Pattern Library**: Geometric patterns
- **Placeholder.com**: For testing layout

---

## 🖼️ Image Optimization Tips

1. **Compress Images**: Use TinyPNG or ImageOptim to reduce file size
2. **Use WebP Format**: Better compression, supported by modern browsers
3. **Lazy Loading**: Images load only when needed
4. **Fallbacks**: Game works perfectly without images

---

## 📐 Quick Reference Table

| Image | Size | Opacity | Priority |
|-------|------|---------|----------|
| YoRHa Logo | 200x200px | 0.8 | Low |
| Pod Icon | 64x64px | 1.0 | Medium |
| Module Backgrounds | 1920x1080px | 0.05 | Low |
| Victory Background | 1920x1080px | 0.1 | Low |
| Glitch Texture | 512x512px | 0.2 | Low |

**Priority Guide**:
- **Low**: Nice to have, purely aesthetic
- **Medium**: Enhances recognition and immersion
- **High**: (None for this game - all images are optional!)

---

## 🚫 What NOT to Use

❌ High-resolution, unmodified copyrighted artwork
❌ Character renders (2B, A2, 9S) without permission
❌ Detailed screenshots that distract from puzzles
❌ Bright, colorful images (breaks the aesthetic)
❌ Watermarked images

---

## ✅ Recommended Simple Enhancement (10 minutes)

If you only have time for ONE enhancement:

**Add a simple Pod 042 icon**:
1. Create a simple geometric shape in any image editor
2. Use: Diamond shape ◆ or hexagon with a dot •
3. Color: #bfa888 (the accent color)
4. 64x64px PNG
5. Replace the ◈ symbol

This gives the Pod messages a visual anchor without copyright concerns!

---

**Remember**: The game is designed to work perfectly WITHOUT images. They're optional polish, not requirements!

