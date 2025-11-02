/**
 * FNV-1a hash for deterministic index selection
 */
export function hashToIndex(seed: string | number, modulo: number): number {
  const str = String(seed);
  let hash = 2166136261; // FNV offset basis

  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619); // FNV prime
  }

  return Math.abs(hash) % modulo;
}

/**
 * Hash a string to a non-negative integer
 */
export function hashString(s: string): number {
  let hash = 0;

  for (let i = 0; i < s.length; i++) {
    const char = s.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }

  return Math.abs(hash);
}
