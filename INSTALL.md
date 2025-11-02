# 4tune Ball - Installation & Testing Guide

## Quick Start

```bash
# Navigate to project directory
cd /Users/d/Desktop/4tune

# Install dependencies (includes new html2canvas)
pnpm install

# Run development server
pnpm dev
```

Open **http://localhost:3000**

---

## What to Expect

### On Load
- **Nebula background** - Pastel pink/purple gradient that shifts slowly
- **Large pulsing ball** - Takes up 60% of viewport, breathing gently
- **Gold/pink glow ring** - Halo around ball that pulses
- **Hint text** - "Click or press Space to shake" (subtle pulse)

### On First Click
1. **Shake animation** (600ms) - Ball rotates ±3°, moves around, scales up
2. **Glow intensifies** - Ring gets brighter during shake
3. **Fortune appears** (0.4s delay) - Text fades in inside ball window
4. **Ball bounces** - Two gentle bounces to confirm fortune arrived
5. **Share button materializes** (1s later) - "🐦 Share on X" fades in below ball
6. **CA appears** (1.5s later) - Contract address fades in below share button

### Interactions
- **Click ball again** - Get new fortune (old one fades out, shake, new one fades in)
- **Press Space** - Same as clicking ball
- **Press N** - Same as clicking ball
- **Click "Share on X"** - Downloads PNG of ball + opens Twitter composer
- **Hover footer** - Text wiggles and turns pink
- **Select CA** - Click to select entire address (easy copy)

---

## Testing the Share Feature

1. **Get a fortune** - Click ball and wait for share button
2. **Click "Share on X"**
3. **Check downloads folder** - Should see `4tune-[timestamp].png`
4. **Check browser** - Twitter/X compose window should open with fortune text
5. **Manual upload** - Attach the downloaded PNG to the tweet

**Note**: Browser security prevents auto-uploading images to Twitter. The workflow downloads the image so you can manually attach it to the tweet.

---

## Animation Details to Observe

### Always Running
- **Nebula shift** (40s loop) - Background gradient slowly moves
- **Glow ring pulse** (4s loop) - Ring opacity and scale oscillate
- **Ball ambient pulse** (3.5s loop) - Ball "breathes" when idle
- **Gloss drift** (10s loop) - White highlight inside ball moves around
- **Text glow** (10s loop) - Fortune text color subtly shifts

### Triggered
- **Shake** (600ms) - On click/spacebar
- **Fortune fade-in** (0.6s) - After shake completes
- **Bounce** (0.8s) - After fortune appears
- **Share button fade** (0.5s) - 1 second after fortune
- **CA fade** (0.5s) - 1.5 seconds after fortune
- **Footer wiggle** (0.5s) - On hover

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| **Space** | Shake ball / get fortune |
| **N** | Shake ball / get fortune (mnemonic: "New") |
| **Tab** | Navigate to ball, then share button |
| **Enter** | Activate focused element |

---

## Mobile Testing

Use browser DevTools device emulation or test on real device:

```bash
# Find your local IP
ifconfig | grep "inet "

# Access from mobile device on same network
http://[YOUR_IP]:3000
```

**Mobile differences**:
- Ball size: 80vw (fills screen width)
- All animations work the same
- Touch works exactly like clicks
- Share button full-width if screen < 640px

---

## Environment Variables

Already configured in `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
FORTUNE_MODE=file
```

**For AI fortunes** (optional):
```env
FORTUNE_MODE=ai
AI_API_KEY=your-openai-key
AI_MODEL=gpt-4o-mini
```

---

## Troubleshooting

### Ball not appearing
- Check browser console for errors
- Verify dev server is running (`pnpm dev`)
- Hard refresh (Cmd+Shift+R / Ctrl+Shift+F5)

### Animations choppy
- Check CPU usage (animations are GPU-accelerated)
- Disable other browser extensions
- Try Chrome/Safari (best performance)

### Share button not working
- Check browser console for html2canvas errors
- Try fallback: Manually screenshot and share
- Ensure popup blocker isn't blocking Twitter window

### Fortune not changing
- Wait for shake animation to complete (600ms)
- Check network tab - should see `/api/fortune` request
- Verify FORTUNE_MODE is set in `.env.local`

---

## Performance Tips

**Optimal experience**:
- Chrome/Safari on desktop
- 60fps display
- No CPU throttling
- Browser hardware acceleration enabled

**To check performance**:
1. Open DevTools → Performance tab
2. Record while shaking ball
3. Check for 60fps (16.7ms frames)
4. All animations should be smooth

---

## Production Build Testing

```bash
# Build production version
pnpm build

# Run production server
pnpm start

# Test at http://localhost:3000
```

Production build includes:
- Minified CSS/JS
- Optimized images
- Tree-shaken dependencies
- html2canvas lazy-loaded

---

## Deployment to Vercel

```bash
# Install Vercel CLI (if not already)
npm i -g vercel

# Deploy
vercel

# Follow prompts, set environment variables in dashboard
```

**Required env vars**:
- `NEXT_PUBLIC_SITE_URL` (your production domain)
- `FORTUNE_MODE` (file or ai)
- `AI_API_KEY` (only if using ai mode)
- `AI_MODEL` (only if using ai mode)

---

## Screenshot Testing

**Best screenshot workflow**:
1. Get fortune
2. Wait for share button
3. Click "Share on X"
4. Check downloaded PNG
5. Verify it includes:
   - Ball with glow
   - Fortune text
   - "4" badge
   - Gloss highlight
   - Transparent background

**Expected output**: Square image (~500×500px at 2x scale = 1000×1000px)

---

## Browser DevTools Tips

**To inspect animations**:
```
DevTools → Elements → Computed → Filter: "animation"
```

**To slow down animations** (for debugging):
```css
/* Add to browser DevTools */
* { animation-duration: 3s !important; }
```

**To disable specific animation**:
```css
.animate-ambient-pulse { animation: none !important; }
```

---

## Success Criteria

✅ Nebula background visible and shifting
✅ Ball pulses when idle
✅ Glow ring visible and pulsing
✅ Click → smooth shake animation
✅ Fortune fades in inside ball
✅ Ball bounces after fortune
✅ Share button appears 1s later
✅ CA appears 1.5s later
✅ Share downloads PNG + opens X
✅ Footer wiggles on hover
✅ Space/N shortcuts work
✅ Mobile: ball fills screen

---

## Next Steps After Testing

1. **Replace CA placeholder** - Update `app/page.tsx` line 83
2. **Customize fortunes** - Edit `lib/fortunes.ts` to add more
3. **Deploy to Vercel** - Share with the world
4. **Monitor analytics** - Track fortune shares
5. **Iterate on feedback** - Tune animations based on user testing

---

## Support

**Issues**: Check browser console first
**Questions**: Review `PREMIUM_UPGRADE_SUMMARY.md`
**Bugs**: Test in different browser

---

**Enjoy your premium meme-oracle! 🔮✨**
