import { NextRequest } from 'next/server';
import { ImageResponse } from 'next/og';
import { getFortuneByIndex } from '@/lib/fortunes';
import { getFortuneById } from '@/lib/ai';

export const runtime = 'edge';

const FORTUNE_MODE = process.env.FORTUNE_MODE || 'file';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://4tunecookie.com';

function extractHost(url: string): string {
  try {
    const hostname = new URL(url).hostname;
    return hostname;
  } catch {
    return '4tunecookie.com';
  }
}

function wrapText(text: string, maxLen: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if ((current + ' ' + word).length <= maxLen) {
      current = current ? current + ' ' + word : word;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }

  if (current) lines.push(current);
  return lines;
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idParam = searchParams.get('i');

  let fortuneText = 'Shake for your fortune';

  if (idParam !== null) {
    const id = parseInt(idParam, 10);

    if (!isNaN(id)) {
      if (FORTUNE_MODE === 'ai') {
        // Try to get from cache
        const cached = getFortuneById(id);
        fortuneText = cached || 'This fortune has expired—shake again.';
      } else {
        // Mode A: file-based
        fortuneText = getFortuneByIndex(id);
      }
    }
  }

  const lines = wrapText(fortuneText, 50);
  const domain = extractHost(SITE_URL);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(135deg, #fffbeb 0%, #ffe4e6 100%)',
          padding: '60px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Title */}
        <div
          style={{
            fontSize: 48,
            fontWeight: 'bold',
            color: '#1f2937',
            marginBottom: 'auto',
          }}
        >
          4tune Ball
        </div>

        {/* Content area */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            gap: '60px',
          }}
        >
          {/* Ball illustration */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <svg width="200" height="200" viewBox="0 0 200 200">
              <defs>
                <radialGradient id="ballGrad" cx="35%" cy="35%">
                  <stop offset="0%" style={{ stopColor: '#444', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#000', stopOpacity: 1 }} />
                </radialGradient>
              </defs>
              <circle cx="100" cy="100" r="90" fill="url(#ballGrad)" />
              <circle cx="70" cy="70" r="25" fill="#fff" opacity="0.18" />
              <circle cx="100" cy="130" r="35" fill="#0c0f14" stroke="#4a4a4a" strokeWidth="4" />
              <circle cx="100" cy="80" r="12" fill="#fff" />
              <text
                x="100"
                y="88"
                textAnchor="middle"
                fontSize="20"
                fontWeight="bold"
                fill="#000"
              >
                4
              </text>
            </svg>
          </div>

          {/* Fortune card */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              background: 'white',
              border: '8px solid #1f2937',
              borderRadius: '16px',
              padding: '48px',
              flex: 1,
              justifyContent: 'center',
              minHeight: '280px',
            }}
          >
            <div
              style={{
                fontSize: 36,
                lineHeight: 1.4,
                color: '#1f2937',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {lines.map((line, i) => (
                <div key={i} style={{ marginBottom: i < lines.length - 1 ? '8px' : '0' }}>
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            fontSize: 28,
            color: '#6b7280',
            marginTop: 'auto',
            textAlign: 'center',
          }}
        >
          {domain}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
