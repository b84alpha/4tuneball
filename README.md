# 4tune Ball

A premium, hypnotic, meme-oracle web app that serves crypto-native fortunes. Built with Next.js, TypeScript, and TailwindCSS.

**Experience**: Minimalist prophetic meme machine optimized for viral social sharing.

## ✨ Features

- **Dominant Fortune Ball**: Massive, glossy orb (60% viewport height) with living animations
- **Nebula Background**: Animated pastel gradient that shifts over 40 seconds
- **Living Animations**:
  - Ambient pulse when idle (breathing effect)
  - Enhanced shake with rotation + ripple
  - Drifting gloss highlight
  - Pulsing gold/pink/purple glow ring
- **Two Fortune Modes**:
  - **Mode A (file)**: 60 prewritten crypto-themed fortunes
  - **Mode B (ai)**: AI-generated fortunes with OpenAI
- **Contextual Sharing**: "🐦 Share on X" button materializes after fortune with PNG screenshot
- **Keyboard Shortcuts**: Space/N to shake
- **Accessibility**: Full keyboard navigation and screen-reader support
- **Permalinks**: Each fortune gets a unique URL with Twitter OG preview
- **Contract Address Display**: Shows CA after fortune for easy copy

## Quick Start

### 1. Install dependencies

```bash
pnpm install
# or npm install / yarn install
```

### 2. Configure environment

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
FORTUNE_MODE=file
# AI_API_KEY=your-openai-key
# AI_MODEL=gpt-4o-mini
```

**Fortune modes**:
- `FORTUNE_MODE=file` - Uses prewritten fortunes (default, no API key needed)
- `FORTUNE_MODE=ai` - Generates fortunes via OpenAI (requires `AI_API_KEY`)

### 3. Run development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for production

```bash
pnpm build
pnpm start
```

## Testing

Run unit tests:

```bash
pnpm test
```

Tests cover:
- Fortune library sanitization
- Seed hashing utilities
- Edge cases and validation

## Deploy to Vercel

### One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual deploy

1. Push your repo to GitHub
2. Import to Vercel
3. Set environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SITE_URL` (your production domain)
   - `FORTUNE_MODE` (`file` or `ai`)
   - `AI_API_KEY` (if using AI mode)
   - `AI_MODEL` (e.g., `gpt-4o-mini`)

4. Deploy

**Important**: The OG image endpoint uses Edge Runtime and will work automatically on Vercel.

## Testing OG Previews Locally

### Option 1: Use Twitter Card Validator

1. Run `pnpm build && pnpm start` (production build required)
2. Expose your local server with ngrok or similar:
   ```bash
   ngrok http 3000
   ```
3. Visit a permalink: `https://your-ngrok-url.app/b?i=7`
4. Paste the URL into [Twitter Card Validator](https://cards-dev.twitter.com/validator)

### Option 2: Direct OG image test

Visit the OG endpoint directly to see the image:

```
http://localhost:3000/api/og?i=7
```

This should render a 1200x630 PNG with the fortune card.

## Project Structure

```
app/
  layout.tsx              # Root layout with metadata
  globals.css             # Tailwind styles
  page.tsx                # Main fortune page (client component)
  b/page.tsx              # Permalink page with OG metadata
  api/
    fortune/route.ts      # Fortune API (Mode A or B)
    og/route.tsx          # OG image generator (Edge)
components/
  FourtuneBall.tsx        # SVG ball with shake animation
  ShareBar.tsx            # New / Share on X / Copy link buttons
  ShareModal.tsx          # Modal with canvas PNG export
lib/
  fortunes.ts             # Mode A: prewritten fortunes + sanitization
  ai.ts                   # Mode B: OpenAI generation + caching
  seed.ts                 # Deterministic hash helpers
  *.test.ts               # Vitest unit tests
```

## Content Guidelines

All fortunes (file or AI) follow these rules:

- **Length**: 60–120 characters
- **Style**: Witty, crypto-aware, mildly cursed
- **Safe for social**: No slurs, NSFW, PII, politics, hashtags, or @mentions
- **Tone**: Crypto Twitter + existential dread + memes

Example: "Your next altcoin is pain." or "Touch grass, not leverage."

## Content Safety (Mode B)

When using AI mode (`FORTUNE_MODE=ai`):

- Fortunes are sanitized through the same filter as Mode A
- Bad word list blocks slurs and NSFW terms
- PII patterns (emails, phone numbers) are rejected
- Failed generations retry up to 3x, then fallback to a safe default
- In-memory LRU cache (500 entries, 1-hour TTL) reduces API calls

## Keyboard Shortcuts

- **Space** or **N**: Shake for new fortune
- **S**: Share on X (when fortune visible)
- **Tab**: Navigate buttons
- **Enter**: Activate focused button

## Expanding Fortunes

Edit `lib/fortunes.ts` and add more strings to the `FORTUNES` array. The current seed has 60; you can expand to 300+.

## License

MIT

---

**powered by bad luck™ | 4tune**
