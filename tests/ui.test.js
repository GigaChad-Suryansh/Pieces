import { describe, it, expect } from 'vitest';
import { tachMarkup, tachUpdate } from '../src/ui/tach.js';
import { createCallout } from '../src/ui/callout.js';
import { strokeAt, STROKES } from '../src/ui/charts.js';
import { writeHash } from '../src/ui/hash.js';
import { pickQuality } from '../src/ui/perf.js';

describe('Tachometer UI helpers (tach.js)', () => {
  describe('tachMarkup', () => {
    it('calculates max scale correctly for various redline values', () => {
      // redline = 6500 -> Math.ceil((6500 + 400) / 1000) * 1000 = 7000
      const markup6500 = tachMarkup(6500);
      expect(markup6500).toContain('data-max="7000"');

      // redline = 7200 -> Math.ceil((7200 + 400) / 1000) * 1000 = 8000
      const markup7200 = tachMarkup(7200);
      expect(markup7200).toContain('data-max="8000"');

      // redline = 5500 -> Math.ceil((5500 + 400) / 1000) * 1000 = 6000
      const markup5500 = tachMarkup(5500);
      expect(markup5500).toContain('data-max="6000"');
    });

    it('generates expected SVG structure and accessibility attributes', () => {
      const markup = tachMarkup(6000);
      expect(markup).toContain('class="tach"');
      expect(markup).toContain('viewBox="0 0 200 200"');
      expect(markup).toContain('role="img"');
      expect(markup).toContain('aria-label="Tachometer"');
      expect(markup).toContain('id="tachNeedle"');
      expect(markup).toContain('id="tachArc"');
      expect(markup).toContain('id="tachNum"');
    });

    it('marks ticks and labels at or above redline with red class', () => {
      const markup = tachMarkup(6000);
      // 6000 and 7000 ticks should have red class
      expect(markup).toContain('tk major red');
      expect(markup).toContain('tl red">6<');
    });
  });

  describe('tachUpdate', () => {
    it('updates needle transform, sweep arc, and RPM readout text', () => {
      const needleStyle = {};
      const arcAttrs = {};
      const numObj = { textContent: '' };

      const root = {
        querySelector(selector) {
          if (selector === '#tachNeedle') {
            return {
              dataset: { max: '7000', a0: '-125', a1: '125' },
              style: needleStyle,
            };
          }
          if (selector === '#tachArc') {
            return {
              setAttribute(attr, val) {
                arcAttrs[attr] = val;
              },
            };
          }
          if (selector === '#tachNum') {
            return numObj;
          }
          return null;
        },
      };

      tachUpdate(root, 3500);

      // RPM 3500 is half of 7000, so angle is -125 + 0.5 * (125 - -125) = 0deg
      expect(needleStyle.transform).toBe('rotate(0deg)');
      expect(numObj.textContent).toBe('3,500');
      expect(arcAttrs.d).toBeDefined();
    });

    it('clamps RPM to maximum scale when RPM exceeds redline/max', () => {
      const needleStyle = {};
      const root = {
        querySelector(selector) {
          if (selector === '#tachNeedle') {
            return {
              dataset: { max: '7000', a0: '-125', a1: '125' },
              style: needleStyle,
            };
          }
          if (selector === '#tachArc') return { setAttribute() {} };
          if (selector === '#tachNum') return { textContent: '' };
          return null;
        },
      };

      tachUpdate(root, 9000);
      // Clamped to 7000 -> max angle = 125deg
      expect(needleStyle.transform).toBe('rotate(125deg)');
    });

    it('handles missing needle safely without throwing', () => {
      const root = { querySelector: () => null };
      expect(() => tachUpdate(root, 3000)).not.toThrow();
    });
  });
});

describe('Callout UI helpers (callout.js)', () => {
  function createMockHost() {
    const elements = new Map();
    const styles = new Map();
    const attributes = new Map();

    const makeElement = (id, className = '') => {
      const el = {
        id,
        className,
        hidden: false,
        textContent: '',
        offsetWidth: 100,
        offsetHeight: 40,
        style: {
          visibility: '',
          stroke: '',
          fill: '',
          color: '',
          transform: '',
          setProperty(prop, val) {
            styles.set(`${id}:${prop}`, val);
          },
          getPropertyValue(prop) {
            return styles.get(`${id}:${prop}`) || '';
          },
        },
        setAttribute(name, val) {
          attributes.set(`${id}:${name}`, String(val));
        },
        getAttribute(name) {
          return attributes.get(`${id}:${name}`) ?? null;
        },
        querySelector(sel) {
          if (sel === '.coSys') return makeElement(`${id}-coSys`, 'coSys');
          if (sel === '.coName') return makeElement(`${id}-coName`, 'coName');
          if (sel === '.coHint') return makeElement(`${id}-coHint`, 'coHint');
          return null;
        },
      };
      elements.set(id, el);
      return el;
    };

    const line = makeElement('coLine');
    const dot = makeElement('coDot');
    const ring = makeElement('coRing');
    const callout = makeElement('callout');
    const hoverTag = makeElement('hoverTag');
    const leader = makeElement('leader');

    const host = {
      clientWidth: 1000,
      clientHeight: 800,
      getBoundingClientRect() {
        return { left: 20, top: 40, width: 1000, height: 800 };
      },
      insertAdjacentHTML() {},
      querySelector(selector) {
        if (selector === '#coLine') return line;
        if (selector === '#coDot') return dot;
        if (selector === '#coRing') return ring;
        if (selector === '#callout') return callout;
        if (selector === '#hoverTag') return hoverTag;
        if (selector === '.leader') return leader;
        return null;
      },
      _elements: elements,
      _attributes: attributes,
      _styles: styles,
    };

    return host;
  }

  it('set() configures callout styles and visibility', () => {
    const host = createMockHost();
    const callout = createCallout(host);

    callout.set({
      name: 'Piston',
      system: 'Engine Block',
      color: '#2f7fe0',
      hint: 'Pushes crankshaft',
    });

    const calloutEl = host._elements.get('callout');
    const leaderEl = host._elements.get('leader');
    expect(calloutEl.style.getPropertyValue('--c')).toBe('#2f7fe0');

    // Passing null should hide the callout
    callout.set(null);
    expect(calloutEl.hidden).toBe(true);
    expect(leaderEl.style.visibility).toBe('hidden');
  });

  it('place() positions callout on right when screen point is on left half', () => {
    const host = createMockHost();
    const callout = createCallout(host);

    callout.set({ name: 'Piston', system: 'Block', color: '#ff0000' });
    callout.place({ x: 200, y: 300 });

    const calloutEl = host._elements.get('callout');
    const leaderEl = host._elements.get('leader');

    expect(calloutEl.hidden).toBe(false);
    expect(leaderEl.style.visibility).toBe('visible');

    // screen.x (200) < 1000 * 0.55 (550) -> placed on right
    // bx = 200 + 70 = 270, by = 300 - 64 - 40/2 = 216
    expect(calloutEl.style.transform).toBe('translate(270px,216px)');

    // leader line endpoint x2 = bx = 270, y2 = by + bh/2 = 236
    expect(host._attributes.get('coLine:x1')).toBe('200');
    expect(host._attributes.get('coLine:y1')).toBe('300');
    expect(host._attributes.get('coLine:x2')).toBe('270');
    expect(host._attributes.get('coLine:y2')).toBe('236');
  });

  it('place() positions callout on left when screen point is on right half', () => {
    const host = createMockHost();
    const callout = createCallout(host);

    callout.set({ name: 'Spark Plug', system: 'Ignition', color: '#00ff00' });
    callout.place({ x: 700, y: 300 });

    const calloutEl = host._elements.get('callout');

    // screen.x (700) >= 550 -> placed on left
    // bx = 700 - 70 - bw(100) = 530, by = 300 - 64 - 20 = 216
    expect(calloutEl.style.transform).toBe('translate(530px,216px)');

    // leader line endpoint x2 = bx + bw = 530 + 100 = 630
    expect(host._attributes.get('coLine:x2')).toBe('630');
  });

  it('place() clamps callout position within host boundaries', () => {
    const host = createMockHost();
    const callout = createCallout(host);

    callout.set({ name: 'Valve', system: 'Valvetrain', color: '#0000ff' });

    // Test top-left boundary clamping (screen point near 0,0)
    callout.place({ x: 5, y: 5 });

    const calloutEl = host._elements.get('callout');
    // bx = 5 + 70 = 75, by = Math.max(64, 5 - 64 - 20) = 64
    expect(calloutEl.style.transform).toBe('translate(75px,64px)');
  });

  it('place() handles null screen point by hiding callout', () => {
    const host = createMockHost();
    const callout = createCallout(host);

    callout.set({ name: 'Piston', system: 'Block', color: '#ff0000' });
    callout.place(null);

    const calloutEl = host._elements.get('callout');
    const leaderEl = host._elements.get('leader');
    expect(calloutEl.hidden).toBe(true);
    expect(leaderEl.style.visibility).toBe('hidden');
  });

  it('hover() positions and toggles hover tag element', () => {
    const host = createMockHost();
    const callout = createCallout(host);

    const hoverTag = host._elements.get('hoverTag');

    // Show hover tag
    callout.hover('Cylinder Head', { clientX: 100, clientY: 150 });
    expect(hoverTag.hidden).toBe(false);
    expect(hoverTag.textContent).toBe('Cylinder Head');

    // position = clientX - host.left + 14 = 100 - 20 + 14 = 94
    // position Y = clientY - host.top + 14 = 150 - 40 + 14 = 124
    expect(hoverTag.style.transform).toBe('translate(94px,124px)');

    // Hide hover tag when text is null/empty
    callout.hover(null, { clientX: 100, clientY: 150 });
    expect(hoverTag.hidden).toBe(true);
  });
});

describe('Chart stroke helpers (charts.js)', () => {
  it('identifies four-stroke engine stroke by crank angle', () => {
    expect(strokeAt(45).id).toBe('Intake');
    expect(strokeAt(200).id).toBe('Compression');
    expect(strokeAt(400).id).toBe('Power');
    expect(strokeAt(600).id).toBe('Exhaust');
  });

  it('wraps crank angles over 720 degrees correctly', () => {
    expect(strokeAt(760).id).toBe('Intake'); // 760 % 720 = 40
    expect(strokeAt(900).id).toBe('Compression'); // 900 % 720 = 180
  });

  it('handles negative crank angles correctly', () => {
    expect(strokeAt(-90).id).toBe('Exhaust'); // (-90 % 720 + 720) % 720 = 630
  });

  it('STROKES array has 4 valid stroke definitions', () => {
    expect(STROKES).toHaveLength(4);
    expect(STROKES.map((s) => s.id)).toEqual(['Intake', 'Compression', 'Power', 'Exhaust']);
  });
});

describe('URL Hash helper (hash.js)', () => {
  it('writeHash creates formatted hash string from object', () => {
    expect(writeHash({ engine: 'i4', part: 'Piston', layer: 2 })).toBe(
      '#engine=i4&part=Piston&layer=2'
    );
  });

  it('writeHash omits undefined fields and layer 0', () => {
    expect(writeHash({ engine: 'v6' })).toBe('#engine=v6');
    expect(writeHash({ engine: 'v6', layer: 0 })).toBe('#engine=v6');
    expect(writeHash({})).toBe('');
  });
});
