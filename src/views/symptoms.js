import { SYMPTOMS } from '../data/symptoms.js';

/**
 * Mounts the symptoms view into the provided root element.
 * @param {HTMLElement} root The root element to mount the view into.
 * @param {Function} onPart Callback when a part is clicked.
 * @returns {object} An object with a show() method.
 */
export function mountSymptoms(root, onPart) {
  root.innerHTML = `
    <section class="page symptoms">
      <header class="pageHead">
        <h2 class="cap">Symptom Finder</h2>
        <h1>What's that noise?</h1>
        <p>Common engine troubles, their likely causes and what they mean. Click a cause to see the part on the engine.</p>
        <div class="search" style="margin-top: 24px; max-width: 400px;">
          <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4.5 4.5"/></svg>
          <input id="sSearch" type="search" placeholder="Search symptoms..." aria-label="Search symptoms" autocomplete="off">
        </div>
      </header>
      <div id="sList" class="sysGrid" style="grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));"></div>
    </section>
  `;

  const input = root.querySelector('#sSearch');
  const list = root.querySelector('#sList');

  function render(filter = '') {
    const term = filter.toLowerCase();
    const filtered = SYMPTOMS.filter(s => 
      s.symptom.toLowerCase().includes(term) || 
      s.note.toLowerCase().includes(term) ||
      s.causes.some(c => c.toLowerCase().includes(term))
    );

    list.innerHTML = filtered.map(s => `
      <article class="card" style="display: grid; gap: 12px; align-content: start;">
        <h2 class="cap" style="color: var(--accent); margin-bottom: 0;">${s.symptom}</h2>
        <p style="font-size: 14px; line-height: 1.5; color: var(--ink-2);">${s.note}</p>
        <div style="margin-top: 4px;">
          <small class="cap" style="color: var(--ink-3); margin-bottom: 8px; display: block;">Likely causes</small>
          <div class="chips">
            ${s.causes.map(c => `<button data-part="${c}">${c}</button>`).join('')}
          </div>
        </div>
      </article>
    `).join('');

    if (filtered.length === 0) {
      const safeFilter = filter.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
      list.innerHTML = `<p class="note" style="grid-column: 1/-1; padding: 40px; text-align: center;">No matches found for "${safeFilter}"</p>`;
    }
  }

  input.addEventListener('input', () => render(input.value));
  
  list.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-part]');
    if (btn && onPart) {
      onPart(btn.dataset.part);
    }
  });

  render();

  return {
    show() {
      if (!root.hidden) input.focus();
    }
  };
}
