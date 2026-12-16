import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

describe('Accessibility labels', () => {
  const mainJsPath = path.resolve(__dirname, '../src/main.js');
  const mainJs = fs.readFileSync(mainJsPath, 'utf8');

  it('every button in src/main.js template strings has text or an aria-label', () => {
    // Regex to find buttons in template strings
    const buttonRegex = /<button([^>]*?)>(.*?)<\/button>/gs;
    let match;
    const failures = [];

    while ((match = buttonRegex.exec(mainJs)) !== null) {
      const attrs = match[1];
      const content = match[2].trim();
      
      const hasAriaLabel = /aria-label=/i.test(attrs);
      const hasText = content.replace(/<[^>]*>?/gm, '').trim().length > 0;
      
      if (!hasAriaLabel && !hasText) {
        failures.push(`Button missing label: ${match[0].replace(/\s+/g, ' ')}`);
      }
    }

    expect(failures, failures.join('\n')).toEqual([]);
  });

  it('every input in src/main.js template strings has an aria-label', () => {
    // Regex to find inputs in template strings
    const inputRegex = /<input([^>]*?)>/gs;
    let match;
    const failures = [];

    while ((match = inputRegex.exec(mainJs)) !== null) {
      const attrs = match[1];
      
      const hasAriaLabel = /aria-label=/i.test(attrs);
      
      if (!hasAriaLabel) {
        failures.push(`Input missing aria-label: ${match[0].replace(/\s+/g, ' ')}`);
      }
    }

    expect(failures, failures.join('\n')).toEqual([]);
  });
});
