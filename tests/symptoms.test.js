import { describe, it, expect } from 'vitest';
import { SYMPTOMS } from '../src/data/symptoms.js';
import { CATALOG } from '../src/data/catalog.js';

describe('Symptoms Data Integrity', () => {
  const partNames = new Set(CATALOG.map(p => p.name));

  it('should have exactly 12 entries', () => {
    expect(SYMPTOMS.length).toBe(12);
  });

  it('should have unique symptoms', () => {
    const symptoms = SYMPTOMS.map(s => s.symptom);
    const uniqueSymptoms = new Set(symptoms);
    expect(uniqueSymptoms.size).toBe(symptoms.length);
  });

  it('should have non-empty notes', () => {
    SYMPTOMS.forEach((item) => {
      expect(item.note.length, `Symptom "${item.symptom}" has too short a note`).toBeGreaterThan(10);
    });
  });

  it('should use valid part names from the catalogue for all causes', () => {
    SYMPTOMS.forEach((item) => {
      item.causes.forEach(partName => {
        expect(partNames.has(partName), `Symptom "${item.symptom}" has invalid cause: ${partName}`).toBe(true);
      });
    });
  });

  it('should have at least one cause per symptom', () => {
    SYMPTOMS.forEach((item) => {
      expect(item.causes.length, `Symptom "${item.symptom}" must have at least one cause`).toBeGreaterThan(0);
    });
  });
});
