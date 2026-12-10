import { describe, it, expect } from 'vitest';
import { pickQuality } from '../src/ui/perf.js';

describe('pickQuality', () => {
  it('returns high for low median frame times', () => {
    expect(pickQuality([16, 16, 16])).toBe('high');
  });

  it('returns low for high median frame times (> 24ms)', () => {
    expect(pickQuality([30, 30, 30])).toBe('low');
  });

  it('correctly calculates median for even length arrays', () => {
    // median of [20, 30] is 25
    expect(pickQuality([20, 30])).toBe('low');
    // median of [20, 24] is 22
    expect(pickQuality([20, 24])).toBe('high');
  });

  it('correctly calculates median for odd length arrays', () => {
    expect(pickQuality([10, 25, 40])).toBe('low');
    expect(pickQuality([10, 24, 40])).toBe('high');
  });

  it('handles empty arrays by returning high', () => {
    expect(pickQuality([])).toBe('high');
  });

  it('handles unsorted arrays', () => {
    expect(pickQuality([40, 10, 25])).toBe('low');
  });
});
