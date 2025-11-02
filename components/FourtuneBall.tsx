'use client';

import { useRef, useState, useEffect } from 'react';

interface FourtuneBallProps {
  isShaking: boolean;
  fortuneText: string;
  onClick: () => void;
}

export default function FourtuneBall({ isShaking, fortuneText, onClick }: FourtuneBallProps) {
  const [showShare, setShowShare] = useState(false);
  const [ballSize, setBallSize] = useState(400);
  const ballContainerRef = useRef<HTMLDivElement>(null);

  // Calculate optimal ball size to fit on screen
  useEffect(() => {
    const calculateSize = () => {
      const vw = window.innerWidth;
      const svh = window.innerHeight;

      // Reserve space for Share + CA + gaps
      const isMobile = vw < 640;
      const reserved = isMobile ? 200 : 240;

      // Calculate: min(0.9*vw, clamp(320px, svh - reserved, 560px))
      const maxWidth = vw * 0.9;
      const heightBased = Math.max(320, Math.min(svh - reserved, 560));
      const size = Math.min(maxWidth, heightBased);

      setBallSize(Math.floor(size));
    };

    calculateSize();
    window.addEventListener('resize', calculateSize);
    return () => window.removeEventListener('resize', calculateSize);
  }, []);

  // Show share button 1s after fortune appears
  useEffect(() => {
    if (fortuneText && !isShaking) {
      const timer = setTimeout(() => setShowShare(true), 1000);
      return () => clearTimeout(timer);
    } else {
      setShowShare(false);
    }
  }, [fortuneText, isShaking]);

  // Wrap text for SVG (multi-line support)
  const wrapText = (text: string, maxLen: number): string[] => {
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
    return lines.slice(0, 5); // Max 5 lines
  };

  const textLines = fortuneText ? wrapText(fortuneText, 20) : [];

  // Dynamic font size based on fortune length
  const getFontSize = () => {
    if (fortuneText.length > 100) return '13';
    if (fortuneText.length > 70) return '15';
    return '16';
  };

  const fontSize = getFontSize();
  const lineHeight = parseInt(fontSize) + 3;

  const handleDownloadBallPng = async () => {
    if (!ballContainerRef.current || !fortuneText) return;

    try {
      // Add exporting class to hide background
      document.documentElement.classList.add('is-exporting');

      // Import html2canvas dynamically
      const html2canvas = (await import('html2canvas')).default;

      const canvas = await html2canvas(ballContainerRef.current, {
        backgroundColor: 'transparent',
        scale: window.devicePixelRatio || 2,
        logging: false,
        width: ballContainerRef.current.offsetWidth,
        height: ballContainerRef.current.offsetHeight,
      });

      // Remove exporting class
      document.documentElement.classList.remove('is-exporting');

      // Create circular mask
      const circleCanvas = document.createElement('canvas');
      const size = Math.min(canvas.width, canvas.height);
      circleCanvas.width = size;
      circleCanvas.height = size;

      const ctx = circleCanvas.getContext('2d');
      if (!ctx) return;

      // Draw circular mask
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      // Draw captured canvas inside mask
      const offsetX = (canvas.width - size) / 2;
      const offsetY = (canvas.height - size) / 2;
      ctx.drawImage(canvas, offsetX, offsetY, size, size, 0, 0, size, size);

      circleCanvas.toBlob((blob) => {
        if (!blob) return;

        // Download the image
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `4tune-ball-${Date.now()}.png`;
        a.click();
        URL.revokeObjectURL(url);

        // Open Twitter intent with fortune text
        const tweetText = `"${fortuneText}"`;
        const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
        window.open(twitterUrl, '_blank', 'noopener,noreferrer');
      }, 'image/png');
    } catch (error) {
      console.error('Failed to share:', error);

      // Remove exporting class if error
      document.documentElement.classList.remove('is-exporting');

      // Fallback: just open Twitter with text
      const tweetText = `"${fortuneText}"`;
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
      window.open(twitterUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="relative flex flex-col items-center gap-4">
      {/* Ball Container - responsive square */}
      <div
        ref={ballContainerRef}
        className={`ball-container relative transition-transform duration-400 ease-out ${
          !isShaking && fortuneText ? 'hover:scale-[1.01]' : ''
        }`}
        style={{
          width: `${ballSize}px`,
          height: `${ballSize}px`,
        }}
      >
        {/* Glow ring */}
        <div className="glow-ring" />

        {/* Ball SVG */}
        <div
          role="button"
          tabIndex={0}
          onClick={onClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onClick();
            }
          }}
          className={`relative cursor-pointer focus:outline-none focus:ring-4 focus:ring-amber-400/40 rounded-full transition-all duration-300 w-full h-full ${
            isShaking ? 'animate-shake-ripple' : 'animate-ambient-pulse'
          }`}
          aria-label="Shake the 4tune Ball"
        >
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 500 500"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <defs>
              {/* Enhanced ball gradient with more depth */}
              <radialGradient id="ballGradient" cx="40%" cy="35%">
                <stop offset="0%" stopColor="#666" stopOpacity="1" />
                <stop offset="50%" stopColor="#2a2a2a" stopOpacity="1" />
                <stop offset="100%" stopColor="#000" stopOpacity="1" />
              </radialGradient>

              {/* Moving gloss highlight gradient */}
              <radialGradient id="glossGradient" cx="50%" cy="50%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="40%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>

              {/* Window gradient for depth */}
              <radialGradient id="windowGradient" cx="50%" cy="35%">
                <stop offset="0%" stopColor="#1f2937" stopOpacity="1" />
                <stop offset="100%" stopColor="#0a0d14" stopOpacity="1" />
              </radialGradient>
            </defs>

            {/* Main sphere */}
            <circle cx="250" cy="250" r="240" fill="url(#ballGradient)" />

            {/* Animated gloss highlight - drifts slowly */}
            <ellipse
              cx="195"
              cy="175"
              rx="90"
              ry="110"
              fill="url(#glossGradient)"
              opacity="0.3"
              className="animate-drift"
            />

            {/* Window area with gradient depth */}
            <circle
              cx="250"
              cy="290"
              r="110"
              fill="url(#windowGradient)"
              stroke="#3a3a3a"
              strokeWidth="4"
            />

            {/* Inner window ring for depth */}
            <circle
              cx="250"
              cy="290"
              r="102"
              fill="none"
              stroke="#252525"
              strokeWidth="2"
              opacity="0.7"
            />

            {/* Fortune text inside window - multi-line with fade-in */}
            {fortuneText && (
              <g className={isShaking ? 'opacity-0' : 'animate-fortune-appear'}>
                {textLines.map((line, i) => {
                  const startY = 290 - ((textLines.length - 1) * lineHeight) / 2;
                  return (
                    <text
                      key={i}
                      x="250"
                      y={startY + i * lineHeight}
                      textAnchor="middle"
                      fontSize={fontSize}
                      fontWeight="500"
                      fill="#ffffff"
                      fontFamily="Inter, system-ui, sans-serif"
                      className="animate-text-glow"
                      style={{
                        textShadow: '0 0 8px rgba(255, 255, 255, 0.3), 0 2px 6px rgba(0, 0, 0, 0.9)',
                      }}
                    >
                      {line}
                    </text>
                  );
                })}
              </g>
            )}

            {/* Top branding group - "4" and "tune" */}
            <g>
              {/* "4" badge circle */}
              <circle cx="250" cy="90" r="26" fill="#fff" opacity="0.98" />
              <circle cx="250" cy="90" r="26" fill="none" stroke="#e0e0e0" strokeWidth="1.5" />

              {/* "4" number */}
              <text
                x="250"
                y="104"
                textAnchor="middle"
                fontSize="38"
                fontWeight="bold"
                fill="#000"
                fontFamily="Inter, system-ui, sans-serif"
              >
                4
              </text>

              {/* "tune" text below badge */}
              <text
                x="250"
                y="135"
                textAnchor="middle"
                fontSize="13"
                fontWeight="600"
                fill="#ffffff"
                fontFamily="Inter, system-ui, sans-serif"
                letterSpacing="1.3"
                opacity="0.85"
                style={{
                  textShadow: '0 0 6px rgba(255, 255, 255, 0.4), 0 1px 3px rgba(0, 0, 0, 0.7)',
                }}
              >
                tune
              </text>
            </g>
          </svg>
        </div>

        {/* Bounce effect after fortune appears */}
        {fortuneText && !isShaking && (
          <div className="absolute inset-0 animate-bounce-subtle pointer-events-none" />
        )}
      </div>

      {/* Contextual Share Button - appears 1s after fortune */}
      {showShare && (
        <button
          onClick={handleDownloadBallPng}
          className="px-6 py-3 rounded-2xl bg-[#1d9bf0] text-white font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-fadeIn flex items-center gap-2"
          style={{ animationDelay: '0.2s' }}
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
          </svg>
          Share on X
        </button>
      )}
    </div>
  );
}
