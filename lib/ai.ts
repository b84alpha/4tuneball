import OpenAI from 'openai';
import { sanitizeFortune } from './fortunes';
import { hashString } from './seed';

const AI_API_KEY = process.env.AI_API_KEY || '';
const AI_MODEL = process.env.AI_MODEL || 'gpt-4o-mini';

let openaiClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openaiClient && AI_API_KEY) {
    openaiClient = new OpenAI({ apiKey: AI_API_KEY });
  }
  if (!openaiClient) {
    throw new Error('OpenAI client not configured');
  }
  return openaiClient;
}

// Simple in-memory LRU cache
interface CacheEntry {
  text: string;
  timestamp: number;
}

const cache = new Map<string, CacheEntry>();
const MAX_CACHE_SIZE = 500;
const TTL_MS = 60 * 60 * 1000; // 1 hour

function cleanCache() {
  const now = Date.now();
  for (const [key, entry] of cache.entries()) {
    if (now - entry.timestamp > TTL_MS) {
      cache.delete(key);
    }
  }

  // If still too large, remove oldest
  if (cache.size > MAX_CACHE_SIZE) {
    const entries = Array.from(cache.entries());
    entries.sort((a, b) => a[1].timestamp - b[1].timestamp);
    const toRemove = entries.slice(0, cache.size - MAX_CACHE_SIZE);
    toRemove.forEach(([key]) => cache.delete(key));
  }
}

const FALLBACK_FORTUNE = "The algorithm is uncertain today.";

export interface GenerateFortuneOptions {
  promptHints?: string;
  seed?: string;
}

/**
 * Generate an AI fortune
 */
export async function generateFortune(options: GenerateFortuneOptions = {}): Promise<string> {
  const { promptHints = '', seed } = options;

  // Check cache if seed provided
  const cacheKey = seed || `minute-${Math.floor(Date.now() / 60000)}`;
  const cached = cache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < TTL_MS) {
    return cached.text;
  }

  cleanCache();

  const systemPrompt = `You are a fortune generator for "4tune Ball" - a crypto-native, witty magic 8-ball.

Rules:
- Generate ONE fortune only
- Length: 60-120 characters
- Style: witty, slightly cursed, crypto-aware
- NO hashtags, NO @mentions, NO politics
- Safe for social media (no slurs, NSFW, PII)
- Tone: mildly pessimistic but playful
- Think: crypto twitter + existential dread + memes

Example style: "Your next altcoin is pain." or "Touch grass, not leverage."

${promptHints ? `Context: ${promptHints}` : ''}`;

  let lastError: Error | null = null;

  // Retry up to 3 times
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const client = getOpenAIClient();
      const response = await client.chat.completions.create({
        model: AI_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: 'Generate one fortune.' }
        ],
        temperature: 0.9,
        max_tokens: 100,
      });

      const text = response.choices[0]?.message?.content?.trim() || '';

      if (!text) {
        throw new Error('Empty response from AI');
      }

      // Sanitize
      const sanitized = sanitizeFortune(text);

      // Cache it
      cache.set(cacheKey, { text: sanitized, timestamp: Date.now() });

      return sanitized;
    } catch (error) {
      lastError = error as Error;
      console.error(`Fortune generation attempt ${attempt + 1} failed:`, error);
    }
  }

  console.error('All fortune generation attempts failed, using fallback');
  return FALLBACK_FORTUNE;
}

/**
 * Get a stable ID for an AI-generated fortune
 */
export function getFortuneId(text: string): number {
  return hashString(text) % 1_000_000;
}

// Server-side cache for id -> text mapping (Mode B permalinks)
export const fortuneIdCache = new Map<number, string>();

export function cacheFortuneById(id: number, text: string) {
  fortuneIdCache.set(id, text);

  // Keep cache bounded
  if (fortuneIdCache.size > MAX_CACHE_SIZE) {
    const keys = Array.from(fortuneIdCache.keys());
    fortuneIdCache.delete(keys[0]);
  }
}

export function getFortuneById(id: number): string | null {
  return fortuneIdCache.get(id) || null;
}
