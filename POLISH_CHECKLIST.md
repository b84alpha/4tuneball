# 4tune Ball - Polish v2 Testing Checklist

## Quick Visual Verification

### 1. Top Branding ✓
```
Expected to see:
     4        ← White circle badge with black "4"
   tune       ← White text, slightly glowing, letter-spaced

Should NOT see:
   - Gray reflection circle
   - Any other small circles near the badge
```

### 2. Ball Appearance ✓
```
Expected:
- Large black glossy sphere
- Gold→pink→purple glow ring around it
- Moving white gloss highlight (drifts slowly)
- Dark window at bottom with fortune text
- Square container (width = height)

Background:
- Very pale rose/lavender gradient
- NOT bright pink/purple
- Subtle, calm, neutral
```

### 3. Fortune Display ✓
```
After clicking ball:
1. Shake animation (rotation + translation)
2. Fortune fades in INSIDE the window
3. Text is white with soft glow
4. Multi-line if needed (up to 5 lines)
5. Readable and centered
```

### 4. Share Button ✓
```
Appears 1 second after fortune:
- Blue button (Twitter blue #1d9bf0)
- Text: "🐦 Share on X"
- Positioned below ball with margin
- Fades in smoothly
```

### 5. Contract Address ✓
```
Appears 1.5 seconds after fortune:
- Small gray text
- Label: "Contract Address" (uppercase, tiny)
- Address: "solanaadress" (monospace)
- Below share button
- Selectable text
```

---

## Interaction Testing

### Click/Tap Ball
- [ ] Ball shakes with rotation
- [ ] Glow ring intensifies during shake
- [ ] Fortune appears after shake completes
- [ ] Ball bounces twice subtly
- [ ] Share button fades in 1s later
- [ ] CA fades in 1.5s later

### Press Space
- [ ] Same as clicking ball
- [ ] Shake triggers
- [ ] Fortune appears

### Press N
- [ ] Same as Space/click
- [ ] Gets new fortune

### Hover Ball (desktop)
- [ ] Slight scale up (1.01x)
- [ ] Smooth transition
- [ ] Cursor changes to pointer

### Click "Share on X"
- [ ] PNG file downloads to Downloads folder
- [ ] Filename format: `4tune-ball-[timestamp].png`
- [ ] Twitter/X opens in new tab
- [ ] Composer has fortune text pre-filled

---

## Screenshot Export Quality

### Check Downloaded PNG

#### File Properties
- [ ] Format: PNG
- [ ] Has alpha channel (transparency)
- [ ] Size: ~1400×1400px (2x scale)
- [ ] File size: 200-500 KB typically

#### Visual Quality
- [ ] **Shape**: Perfect circle (no square edges)
- [ ] **Background**: Fully transparent
- [ ] **Ball**: Black gradient sphere visible
- [ ] **Glow ring**: Gold/pink/purple halo around ball
- [ ] **"4" badge**: White circle with black "4"
- [ ] **"tune" text**: White, glowing, below badge
- [ ] **Fortune**: White text inside dark window
- [ ] **Gloss**: White highlight on ball surface
- [ ] **No UI**: No buttons, hints, or CA in image

#### Quality Checks
- [ ] Sharp edges (not blurry)
- [ ] Glow renders properly
- [ ] Text readable
- [ ] No artifacts or compression issues
- [ ] Transparent edges are clean

---

## Animation Verification

### Always Running (Idle State)
- [ ] **Ball breathing** (3.5s pulse)
- [ ] **Glow ring pulsing** (4s)
- [ ] **Gloss drifting** (10s loop)
- [ ] **Background shifting** (40s, very slow)
- [ ] All animations smooth (60fps)

### Triggered
- [ ] **Shake**: 600ms with rotation + scale
- [ ] **Fortune fade**: 0.4s delay, 0.6s duration
- [ ] **Bounce**: After fortune, 0.8s
- [ ] **Share button**: Fades in 1s after fortune
- [ ] **CA**: Fades in 1.5s after fortune

---

## Mobile Testing

### Layout
- [ ] Ball fills ~90% of screen width
- [ ] Square aspect ratio maintained
- [ ] Share button visible and tappable
- [ ] CA text readable
- [ ] No horizontal scroll

### Touch Interactions
- [ ] Tap ball → shake works
- [ ] Tap share → download + Twitter open
- [ ] All animations smooth
- [ ] No lag or jank

### Export on Mobile
- [ ] PNG downloads to device
- [ ] Same circular transparent format
- [ ] High resolution (2x scale)

---

## Browser Compatibility

### Chrome/Edge
- [ ] All animations work
- [ ] html2canvas captures correctly
- [ ] Circular mask applies
- [ ] Download works

### Safari
- [ ] Animations smooth
- [ ] Screenshot capture works
- [ ] Transparency preserved
- [ ] Download prompts correctly

### Firefox
- [ ] All features work
- [ ] Export quality good
- [ ] No console errors

---

## Visual Comparison

### Background Color
```
OLD: Bright pink → purple nebula
NEW: Pale rose → light lavender (subtle)

✓ Check: Background should be very soft, almost neutral
```

### Top Branding
```
OLD: "4" badge + gray circle
NEW: "4" badge + "tune" text

✓ Check: Should see "4tune" as unified branding
```

### Container Shape
```
OLD: Flexible aspect ratio
NEW: Perfect square (aspect-square)

✓ Check: Ball container should be same width and height
```

### Export Output
```
OLD: Rectangular with background color
NEW: Circular with transparent background

✓ Check: Open downloaded PNG in image editor
         → Should see circle on transparent layer
```

---

## Common Issues & Fixes

### Issue: "tune" text not visible
**Check**:
- SVG text element at y="135"
- Fill color is #ffffff
- Opacity 0.85
- Font size 13px

### Issue: Export not circular
**Check**:
- Circular mask code in handleShare()
- ctx.arc() creating proper clip path
- Canvas size = Math.min(width, height)

### Issue: Export has background
**Check**:
- html2canvas option: `backgroundColor: null`
- NOT `backgroundColor: 'transparent'`
- Should be `null` for true transparency

### Issue: Ball not square on screen
**Check**:
- Container has `aspect-square` class
- Width: `w-[min(90vw,720px)]`
- Tailwind processing aspect-square utility

### Issue: Gray circle still visible
**Check**:
- No extra `<circle>` elements near badge
- Only two circles for badge (fill + stroke)
- Text element for "tune" instead of circle

---

## Performance Checks

### FPS (use DevTools Performance)
- [ ] Idle: 60fps
- [ ] During shake: 60fps
- [ ] During animations: 60fps

### CPU Usage
- [ ] Idle: <2%
- [ ] During animations: <5%

### Memory
- [ ] Initial load: ~15-20 MB
- [ ] After 10 fortunes: <25 MB (no leaks)

---

## Final Approval Checklist

### Visual Polish ✓
- [ ] "4tune" branding clear and balanced
- [ ] No unnecessary elements
- [ ] Glow ring visible and attractive
- [ ] Fortune text readable
- [ ] Background subtle and pleasant

### Functionality ✓
- [ ] Shake animation satisfying
- [ ] Fortune appears reliably
- [ ] Share button appears on time
- [ ] Download works consistently
- [ ] Twitter opens correctly

### Export Quality ✓
- [ ] PNG is circular
- [ ] Background transparent
- [ ] High resolution (2x)
- [ ] Clean edges
- [ ] Includes all ball elements
- [ ] Excludes UI elements

### Cross-Platform ✓
- [ ] Works on desktop (Chrome, Safari, Firefox)
- [ ] Works on mobile (iOS Safari, Chrome Android)
- [ ] Export works on all platforms
- [ ] No console errors

### Meme-Ready ✓
- [ ] Looks iconic
- [ ] Easy to share
- [ ] Transparent bg for compositing
- [ ] Clean circular crop
- [ ] Premium aesthetic

---

## Success Criteria

**The 4tune Ball is ready when:**

1. ✅ User sees "4tune" branding immediately
2. ✅ Ball dominates the screen (large, centered)
3. ✅ Shake animation feels satisfying
4. ✅ Fortune appears inside ball clearly
5. ✅ Share workflow is smooth (1-tap)
6. ✅ Downloaded PNG is perfect circle with transparent bg
7. ✅ Image looks premium and shareable
8. ✅ Works consistently across devices
9. ✅ No bugs or visual glitches
10. ✅ User wants to share it immediately

**When all above are ✓ → Ship it! 🚀**

---

## Quick Test Script

```bash
# 1. Start dev server
pnpm dev

# 2. Open browser
open http://localhost:3000

# 3. Visual check
- See "4tune" at top
- See pulsing ball
- See neutral background

# 4. Interaction check
- Click ball
- See shake + fortune
- Wait for share button
- Click share
- Check downloaded PNG

# 5. PNG verification
- Open in Preview/Photos
- Verify circle shape
- Verify transparent background
- Verify includes: ball, glow, 4tune, fortune

# 6. Twitter check
- Verify composer opened
- Verify fortune text pre-filled
- Manually attach downloaded PNG
- Preview should look clean
```

---

**If all checks pass → Production ready! 🎉**
