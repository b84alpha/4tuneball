export const FORTUNES = [
  "You are early. But so is everyone else.",
  "Your next altcoin is pain.",
  "Don't check DexScreener today.",
  "The top is in. Again.",
  "You will paper-hand the exact bottom.",
  "Utility arrives when memes get bored.",
  "Buy coffee before confidence.",
  "Today you are the exit liquidity you seek.",
  "She texts back at 69,000.",
  "Your alpha is vibes in a trench coat.",
  "Touch grass, not leverage.",
  "One last entry is three too many.",
  "Patience prints. Panic paints.",
  "New meta: survive.",
  "WAGMI (some exclusions apply).",
  "If it's obvious, it's priced.",
  "Green candle, red flag.",
  "The coin you mock will 5× out of spite.",
  "Your wallet wants water and sleep.",
  "God-tier entry, mortal exit.",
  "You'll miss the top by a screenshot.",
  "Resistance is a suggestion.",
  "Bear market is a personality test.",
  "Your next yes is a no with better PR.",
  "Your TP is the market's stop hunt.",
  "Great thesis, unfortunate timing.",
  "Liquidity arrives when patience leaves.",
  "The chart is a mirror today.",
  "Rotate into sleep. It compounds.",
  "FOMO is marketing with tears.",
  "Signals align when you don't.",
  "Entry good. Narrative mid.",
  "Rug immunity not included.",
  "Don't short boredom.",
  "Szn flips when you blink.",
  "Your edge is rest.",
  "Hope is not a stop loss.",
  "Fees eat quiet winners.",
  "Volatility loves attention.",
  "Your bags prefer silence.",
  "Meme first, meaning later.",
  "Overfitting is cope in a tie.",
  "Green day, gray future.",
  "If in doubt, zoom out of apps.",
  "The crowd is right until it isn't.",
  "DCA your ego.",
  "Tops trend on your timeline.",
  "Missed entry is still alpha.",
  "Narratives expire like milk.",
  "You'll exit early, brag anyway.",
  "Fear is a strong inverse ETF.",
  "Grind quietly, share sparingly.",
  "You'll buy back higher and survive.",
  "The dip was performance art.",
  "Liquidity prefers patience.",
  "Your hero is also coping.",
  "Gains fear screenshots.",
  "The market hates certainty.",
  "Consider touching spreadsheet.",
  "You didn't need that leverage anyway.",
];

const BAD_WORDS = [
  'fuck', 'shit', 'damn', 'ass', 'bitch', 'slut', 'whore', 'cunt',
  'nigger', 'nigga', 'fag', 'faggot', 'retard', 'tranny',
  // Add more as needed
];

/**
 * Get fortune by index (wraps modulo)
 */
export function getFortuneByIndex(i: number): string {
  const index = ((i % FORTUNES.length) + FORTUNES.length) % FORTUNES.length;
  return FORTUNES[index].trim();
}

/**
 * Sanitize fortune text
 * - Trim whitespace
 * - Ensure length 1-200 chars
 * - Strip newlines
 * - Block slurs/NSFW
 */
export function sanitizeFortune(s: string): string {
  // Trim and strip newlines
  let text = s.trim().replace(/\n/g, ' ').replace(/\s+/g, ' ');

  // Length check
  if (text.length < 1 || text.length > 200) {
    throw new Error('Fortune length must be 1-200 characters');
  }

  // Check for bad words
  const lower = text.toLowerCase();
  for (const word of BAD_WORDS) {
    if (lower.includes(word)) {
      throw new Error('Fortune contains inappropriate content');
    }
  }

  // Basic PII patterns (email, phone)
  if (/@\w+\.\w+/.test(text) || /\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/.test(text)) {
    throw new Error('Fortune contains potential PII');
  }

  return text;
}
