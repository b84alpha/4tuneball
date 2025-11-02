import { NextRequest, NextResponse } from 'next/server';
import { getFortuneByIndex, FORTUNES } from '@/lib/fortunes';
import { hashToIndex } from '@/lib/seed';
import { generateFortune, getFortuneId, cacheFortuneById } from '@/lib/ai';

const FORTUNE_MODE = process.env.FORTUNE_MODE || 'file';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const seed = searchParams.get('seed');

  try {
    if (FORTUNE_MODE === 'ai') {
      // Mode B: AI-generated
      const text = await generateFortune({ seed: seed || undefined });
      const id = getFortuneId(text);

      // Cache for permalinks
      cacheFortuneById(id, text);

      return NextResponse.json({ id, text });
    } else {
      // Mode A: File-based
      let index: number;

      if (seed) {
        index = hashToIndex(seed, FORTUNES.length);
      } else {
        index = Math.floor(Math.random() * FORTUNES.length);
      }

      const text = getFortuneByIndex(index);
      return NextResponse.json({ id: index, text });
    }
  } catch (error) {
    console.error('Fortune API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate fortune' },
      { status: 500 }
    );
  }
}
