import { describe, it, expect } from 'vitest';
import { getFortuneByIndex, sanitizeFortune, FORTUNES } from './fortunes';

describe('fortunes library', () => {
  describe('getFortuneByIndex', () => {
    it('should return valid fortune for index within range', () => {
      const fortune = getFortuneByIndex(0);
      expect(fortune).toBe(FORTUNES[0]);
    });

    it('should wrap negative indices', () => {
      const fortune = getFortuneByIndex(-1);
      expect(fortune).toBe(FORTUNES[FORTUNES.length - 1]);
    });

    it('should wrap indices larger than array length', () => {
      const fortune = getFortuneByIndex(FORTUNES.length + 5);
      expect(fortune).toBe(FORTUNES[5]);
    });

    it('should return trimmed text', () => {
      const fortune = getFortuneByIndex(0);
      expect(fortune).toBe(fortune.trim());
    });
  });

  describe('sanitizeFortune', () => {
    it('should accept valid fortune text', () => {
      const text = 'Your next altcoin is pain.';
      expect(sanitizeFortune(text)).toBe(text);
    });

    it('should trim whitespace', () => {
      const text = '  Fortune with spaces  ';
      expect(sanitizeFortune(text)).toBe('Fortune with spaces');
    });

    it('should strip newlines', () => {
      const text = 'Line one\nLine two';
      expect(sanitizeFortune(text)).toBe('Line one Line two');
    });

    it('should reject text that is too short', () => {
      expect(() => sanitizeFortune('')).toThrow('length must be 1-200');
    });

    it('should reject text that is too long', () => {
      const longText = 'a'.repeat(201);
      expect(() => sanitizeFortune(longText)).toThrow('length must be 1-200');
    });

    it('should reject text with inappropriate content', () => {
      expect(() => sanitizeFortune('This contains fuck')).toThrow('inappropriate content');
    });

    it('should reject text with potential email', () => {
      expect(() => sanitizeFortune('Contact me@example.com')).toThrow('potential PII');
    });

    it('should reject text with phone number', () => {
      expect(() => sanitizeFortune('Call 555-123-4567')).toThrow('potential PII');
    });

    it('should normalize multiple spaces', () => {
      const text = 'Too   many    spaces';
      expect(sanitizeFortune(text)).toBe('Too many spaces');
    });
  });

  describe('FORTUNES array', () => {
    it('should have at least 60 fortunes', () => {
      expect(FORTUNES.length).toBeGreaterThanOrEqual(60);
    });

    it('should have all fortunes within acceptable length', () => {
      FORTUNES.forEach((fortune) => {
        expect(fortune.length).toBeGreaterThan(0);
        expect(fortune.length).toBeLessThanOrEqual(200);
      });
    });

    it('should have no duplicate fortunes', () => {
      const set = new Set(FORTUNES);
      expect(set.size).toBe(FORTUNES.length);
    });
  });
});
