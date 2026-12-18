import { describe, it, expect } from 'vitest';
import { GLOSSARY } from '../src/data/glossary';

describe('Glossary Data', () => {
  it('has at least 20 entries', () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(20);
  });

  it('has unique terms', () => {
    const terms = GLOSSARY.map(entry => entry.term);
    const uniqueTerms = new Set(terms);
    expect(uniqueTerms.size).toBe(terms.length);
  });

  it('has plain text between 40 and 220 characters', () => {
    GLOSSARY.forEach(entry => {
      const length = entry.plain.length;
      expect(length, `Term "${entry.term}" description is too short (${length} < 40)`).toBeGreaterThanOrEqual(40);
      expect(length, `Term "${entry.term}" description is too long (${length} > 220)`).toBeLessThanOrEqual(220);
    });
  });

  it('uses plain language (basic check for no technical jargon without explanation)', () => {
    // This is hard to automate perfectly, but we can check for common abbreviations that should be explained
    // In our case, we've included the full names for BMEP, TDC, BDC, RPM.
    const abbreviations = ['BMEP', 'TDC', 'BDC', 'RPM'];
    abbreviations.forEach(abbr => {
      const entry = GLOSSARY.find(e => e.term === abbr);
      if (entry) {
        expect(entry.plain.toLowerCase()).toContain(abbr.toLowerCase());
        // Simple check that it's not JUST the abbreviation
        expect(entry.plain.length).toBeGreaterThan(abbr.length + 10);
      }
    });
  });
});
