import { describe, it, expect } from 'vitest';
import { QUIZ } from '../src/data/quiz.js';
import { CATALOG } from '../src/data/catalog.js';

describe('Quiz Data Integrity', () => {
  const partNames = new Set(CATALOG.map(p => p.name));

  it('should have exactly 20 questions', () => {
    expect(QUIZ.length).toBe(20);
  });

  it('should have unique questions', () => {
    const questions = QUIZ.map(q => q.q);
    const uniqueQuestions = new Set(questions);
    expect(uniqueQuestions.size).toBe(questions.length);
  });

  it('should have 4 options for every question', () => {
    QUIZ.forEach((item, index) => {
      expect(item.options.length, `Question ${index} should have 4 options`).toBe(4);
    });
  });

  it('should have a valid answer index', () => {
    QUIZ.forEach((item, index) => {
      expect(item.answer, `Question ${index} answer should be 0, 1, 2, or 3`).toBeGreaterThanOrEqual(0);
      expect(item.answer, `Question ${index} answer should be 0, 1, 2, or 3`).toBeLessThanOrEqual(3);
    });
  });

  it('should use valid part names from the catalogue', () => {
    QUIZ.forEach((item, index) => {
      expect(partNames.has(item.partName), `Question ${index} has invalid partName: ${item.partName}`).toBe(true);
    });
  });

  it('should have non-empty why explanations', () => {
    QUIZ.forEach((item, index) => {
      expect(item.why.length, `Question ${index} has empty why explanation`).toBeGreaterThan(10);
    });
  });
});
