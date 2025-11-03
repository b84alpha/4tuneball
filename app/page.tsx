'use client';

import { useState, useEffect, useCallback } from 'react';
import FourtuneBall from '@/components/FourtuneBall';
import ShareModal from '@/components/ShareModal';

export default function Home() {
  const [shaking, setShaking] = useState(false);
  const [fortuneId, setFortuneId] = useState<number | null>(null);
  const [fortuneText, setFortuneText] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [shakeDebounce, setShakeDebounce] = useState(false);

  const shake = useCallback(async () => {
    if (shakeDebounce || shaking) return;

    setShakeDebounce(true);
    setShaking(true);

    // Wait for animation
    setTimeout(async () => {
      try {
        const res = await fetch('/api/fortune');
        const data = await res.json();

        if (data.id !== undefined && data.text) {
          setFortuneId(data.id);
          setFortuneText(data.text);
        }
      } catch (error) {
        console.error('Failed to fetch fortune:', error);
        setFortuneText('The spirits are unavailable. Try again.');
      } finally {
        setShaking(false);
        setTimeout(() => setShakeDebounce(false), 300);
      }
    }, 600);
  }, [shakeDebounce, shaking]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case ' ':
        case 'spacebar':
          e.preventDefault();
          shake();
          break;
        case 'n':
          e.preventDefault();
          shake();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shake]);

  return (
    <>
      {/* Background layer */}
      <div className="page-bg" />

      {/* Main content - single screen, no scroll */}
      <div className="min-h-svh flex flex-col items-center justify-center px-4 py-6 relative z-10">
        <div className="flex flex-col items-center justify-center gap-5 w-full max-w-2xl">
          {/* Ball */}
          <FourtuneBall
            isShaking={shaking}
            fortuneText={fortuneText}
            onClick={shake}
          />

          {/* Hint text - only when no fortune */}
          {!fortuneText && (
            <p className="text-gray-400/60 text-sm animate-pulse">
              Click or press Space to shake
            </p>
          )}

          {/* CA Display - appears after fortune */}
          {fortuneText && (
            <div className="text-center animate-fadeIn" style={{ animationDelay: '1.5s' }}>
              <div className="font-mono text-xs text-gray-500/70 tracking-wide">
                CA: 8ypDXhRCmkzSLtRqCV8gyxtJ6neERhw7eFPGvKaepump
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="absolute bottom-4 text-center text-xs text-gray-400/70 select-none">
          <span className="inline-block animate-footer-wiggle transition-colors hover:text-pink-400 cursor-default">
            powered by bad luck™ | 4tune
          </span>
        </footer>
      </div>

      {/* Share modal - keeping for backward compatibility but hidden by default */}
      {fortuneId !== null && fortuneText && showModal && (
        <ShareModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          fortuneId={fortuneId}
          fortuneText={fortuneText}
        />
      )}
    </>
  );
}
