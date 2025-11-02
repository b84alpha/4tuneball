'use client';

import { useEffect, useRef, useState } from 'react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  fortuneId: number;
  fortuneText: string;
}

export default function ShareModal({ isOpen, onClose, fortuneId, fortuneText }: ShareModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://4tunecookie.com');
  const permalink = `${siteUrl}/b?i=${fortuneId}`;

  useEffect(() => {
    if (!isOpen || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 1200;
    canvas.height = 630;

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
    gradient.addColorStop(0, '#fffbeb');
    gradient.addColorStop(1, '#ffe4e6');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 630);

    // Title
    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 48px system-ui, sans-serif';
    ctx.fillText('4tune Ball', 60, 120);

    // Draw simple ball
    const ballX = 200;
    const ballY = 400;
    const ballR = 90;

    // Ball gradient
    const ballGrad = ctx.createRadialGradient(
      ballX - 30,
      ballY - 30,
      0,
      ballX,
      ballY,
      ballR
    );
    ballGrad.addColorStop(0, '#444');
    ballGrad.addColorStop(1, '#000');

    ctx.fillStyle = ballGrad;
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballR, 0, Math.PI * 2);
    ctx.fill();

    // Highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.beginPath();
    ctx.arc(ballX - 30, ballY - 30, 25, 0, Math.PI * 2);
    ctx.fill();

    // Window
    ctx.fillStyle = '#0c0f14';
    ctx.strokeStyle = '#4a4a4a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(ballX, ballY + 30, 35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Badge
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(ballX, ballY - 40, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#000';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('4', ballX, ballY - 40);

    // Fortune card
    const cardX = 420;
    const cardY = 180;
    const cardW = 700;
    const cardH = 280;

    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 16);
    ctx.fill();
    ctx.stroke();

    // Fortune text
    ctx.fillStyle = '#1f2937';
    ctx.font = '36px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Wrap text
    const words = fortuneText.split(' ');
    const lines: string[] = [];
    let currentLine = '';
    const maxWidth = cardW - 96;

    for (const word of words) {
      const testLine = currentLine ? currentLine + ' ' + word : word;
      const metrics = ctx.measureText(testLine);

      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);

    const lineHeight = 50;
    const textStartY = cardY + cardH / 2 - ((lines.length - 1) * lineHeight) / 2;

    lines.forEach((line, i) => {
      ctx.fillText(line, cardX + cardW / 2, textStartY + i * lineHeight);
    });

    // Footer domain
    try {
      const domain = new URL(siteUrl).hostname;
      ctx.fillStyle = '#6b7280';
      ctx.font = '28px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(domain, 600, 580);
    } catch {
      ctx.fillStyle = '#6b7280';
      ctx.font = '28px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('4tunecookie.com', 600, 580);
    }
  }, [isOpen, fortuneText, siteUrl]);

  const handleDownload = () => {
    if (!canvasRef.current) return;

    canvasRef.current.toBlob((blob) => {
      if (!blob) return;

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fortune-${fortuneId}.png`;
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  const handleTweet = () => {
    const tweetText = `"${fortuneText}"\n🥠 ${permalink}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(permalink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Share Your Fortune</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-3xl leading-none"
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        {/* Canvas preview */}
        <div className="mb-6 border-4 border-gray-200 rounded overflow-hidden">
          <canvas
            ref={canvasRef}
            className="w-full h-auto"
            style={{ maxHeight: '400px' }}
          />
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={handleTweet}
            className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors"
          >
            Tweet
          </button>

          <button
            onClick={handleCopy}
            className="px-6 py-3 bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors"
          >
            {copied ? 'Copied!' : 'Copy Link'}
          </button>

          <button
            onClick={handleDownload}
            className="px-6 py-3 bg-rose-500 text-white font-semibold rounded-lg hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-400 transition-colors"
          >
            Download PNG
          </button>
        </div>
      </div>
    </div>
  );
}
