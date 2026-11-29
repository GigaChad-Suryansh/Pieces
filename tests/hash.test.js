import { describe, it, expect } from 'vitest';
import { parseHash } from '../src/ui/hash.js';

describe('parseHash', () => {
  it('parses engine, part, and layer from hash with leading #', () => {
    expect(parseHash('#engine=i4&part=Piston&layer=2')).toEqual({
      engine: 'i4',
      part: 'Piston',
      layer: 2,
    });
  });

  it('parses hash without leading #', () => {
    expect(parseHash('engine=v6&part=Crankshaft&layer=1')).toEqual({
      engine: 'v6',
      part: 'Crankshaft',
      layer: 1,
    });
  });

  it('ignores unknown parameters', () => {
    expect(parseHash('#engine=i4&foo=bar&unknown=123')).toEqual({
      engine: 'i4',
      part: undefined,
      layer: undefined,
    });
  });

  it('handles layer 0 correctly', () => {
    expect(parseHash('#engine=i4&layer=0')).toEqual({
      engine: 'i4',
      part: undefined,
      layer: 0,
    });
  });

  it('ignores invalid or non-integer layer values', () => {
    expect(parseHash('#layer=abc')).toEqual({
      engine: undefined,
      part: undefined,
      layer: undefined,
    });
    expect(parseHash('#layer=1.5')).toEqual({
      engine: undefined,
      part: undefined,
      layer: undefined,
    });
  });

  it('handles empty string, null, or undefined', () => {
    expect(parseHash('')).toEqual({
      engine: undefined,
      part: undefined,
      layer: undefined,
    });
    expect(parseHash(null)).toEqual({
      engine: undefined,
      part: undefined,
      layer: undefined,
    });
    expect(parseHash(undefined)).toEqual({
      engine: undefined,
      part: undefined,
      layer: undefined,
    });
  });

  it('decodes percent-encoded values like part names with spaces', () => {
    expect(parseHash('#part=Cylinder%20head')).toEqual({
      engine: undefined,
      part: 'Cylinder head',
      layer: undefined,
    });
  });
});
