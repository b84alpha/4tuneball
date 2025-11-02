import { describe, it, expect } from 'vitest';
import { hashToIndex, hashString } from './seed';

describe('seed utilities', () => {
  describe('hashToIndex', () => {
    it('should return consistent index for same seed', () => {
      const result1 = hashToIndex('test-seed', 100);
      const result2 = hashToIndex('test-seed', 100);
      expect(result1).toBe(result2);
    });

    it('should return value within modulo range', () => {
      const result = hashToIndex('any-seed', 50);
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThan(50);
    });

    it('should handle numeric seeds', () => {
      const result = hashToIndex(12345, 100);
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThan(100);
    });

    it('should produce different indices for different seeds', () => {
      const result1 = hashToIndex('seed-a', 100);
      const result2 = hashToIndex('seed-b', 100);
      // Highly likely to be different (not guaranteed but statistically sound)
      expect(result1).not.toBe(result2);
    });
  });

  describe('hashString', () => {
    it('should return non-negative integer', () => {
      const result = hashString('test string');
      expect(result).toBeGreaterThanOrEqual(0);
      expect(Number.isInteger(result)).toBe(true);
    });

    it('should return consistent hash for same string', () => {
      const result1 = hashString('consistent');
      const result2 = hashString('consistent');
      expect(result1).toBe(result2);
    });

    it('should produce different hashes for different strings', () => {
      const result1 = hashString('string-a');
      const result2 = hashString('string-b');
      expect(result1).not.toBe(result2);
    });
  });
});
