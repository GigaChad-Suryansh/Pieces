/**
 * Decides quality based on frame times.
 * @param {number[]} frameTimesMs 
 * @returns {"high" | "low"}
 */
export function pickQuality(frameTimesMs) {
  if (!frameTimesMs || frameTimesMs.length === 0) {
    return 'high';
  }

  const sorted = [...frameTimesMs].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  
  const median = sorted.length % 2 !== 0
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;

  return median > 24 ? 'low' : 'high';
}
