import { GLOSSARY } from '../data/glossary.js';

/**
 * Mounts the glossary view into the provided root element.
 * @param {HTMLElement} root The root element to mount the view into.
 * @returns {object} An object with a show() method.
 */
export function mountGlossary(root) {
  root.innerHTML = `
    <section class="page glossary">
      <header class="pageHead">
        <h2 class="cap">Glossary</h2>
        <h1>Terms of the trade.</h1>
        <p>Engine technicalities explained in plain language, from BMEP to TDC.</p>
        <div class="search" style="margin-top: 24px; max-width: 400px;">
          <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4.5 4.5"/></svg>
          <input type="text" id="gSearch" placeholder="Search terms..." aria-label="Search glossary" autocomplete="off">
        </div>
      </header>
      <div id="gList" class="sysGrid" style="grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));"></div>
    </section>
  `;

  const input = root.querySelector('#gSearch');
  const list = root.querySelector('#gList');

  function render(filter = '') {
    const term = filter.toLowerCase();
    const filtered = GLOSSARY.filter(g => 
      g.term.toLowerCase().includes(term) || 
      g.plain.toLowerCase().includes(term)
    );

    list.innerHTML = filtered.map(g => `
      <article class="card" style="display: grid; gap: 8px; align-content: start;">
        <h2 class="cap" style="color: var(--accent);">${g.term}</h2>
        <p style="font-size: 14px; line-height: 1.5; color: var(--ink-2);">${g.plain}</p>
      </article>
    `).join('');

    if (filtered.length === 0) {
      const safeFilter = filter.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
      list.innerHTML = `<p class="note" style="grid-column: 1/-1; padding: 40px; text-align: center;">No matches found for "${safeFilter}"</p>`;
    }
  }

  input.addEventListener('input', () => render(input.value));
  render();

  return {
    show() {
      // Nothing special needed for now
    }
  };
}
