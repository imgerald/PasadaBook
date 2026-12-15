import { sampleDays } from '../sample-data.js';
import { computeNet, goalProgress } from '../lib/calc.js';
import { entryError, CATEGORIES } from '../lib/validate.js';
import { peso, longDate } from '../lib/format.js';

const QUICK_FARES = [15, 20, 30, 50, 100, 150];
const day = sampleDays[0];
const DAILY_GOAL = 800;

const addEntry = (view, entry) => {
  const message = document.querySelector('#message');
  const error = entryError(entry);
  message.textContent = error;
  message.hidden = !error;
  if (error) return;
  day.entries.push({ ...entry, amount: Number(entry.amount) });
  showToday(view);
};

export const showToday = (view) => {
  view.innerHTML = `
    <section class="card">
      <p class="muted">Take-home, ${longDate(day.date)}</p>
      <p class="total">${peso(computeNet(day))}</p>
      <p class="muted">${goalProgress(computeNet(day), DAILY_GOAL)}% of ${peso(DAILY_GOAL)} goal</p>
      <progress max="100" value="${goalProgress(computeNet(day), DAILY_GOAL)}"></progress>
    </section>
    <h2>Add fare</h2>
    <div class="grid">
      ${QUICK_FARES.map((amount) => `<button data-amount="${amount}">₱${amount}</button>`).join('')}
    </div>
    <form id="fare" class="inline" novalidate>
      <input name="amount" type="number" placeholder="Other amount" aria-label="Other fare amount">
      <button>Add fare</button>
    </form>
    <h2>Add expense</h2>
    <form id="expense" class="card" novalidate>
      <label>Type <select name="category">
        ${CATEGORIES.map((c) => `<option>${c}</option>`).join('')}
      </select></label>
      <label>Amount <input name="amount" type="number"></label>
      <button>Add expense</button>
    </form>
    <h2>Entries</h2>
    <section class="card">
      ${day.entries.map(({ type, category, amount }) =>
        `<div class="row"><span>${category ?? type}</span><strong>${peso(amount)}</strong></div>`).join('')}
    </section>`;

  view.querySelectorAll('[data-amount]').forEach((button) => {
    button.onclick = () => addEntry(view, { type: 'fare', amount: button.dataset.amount });
  });

  view.querySelectorAll('form').forEach((form) => {
    form.onsubmit = (event) => {
      event.preventDefault();
      const type = form.id === 'fare' ? 'fare' : 'expense';
      addEntry(view, { type, ...Object.fromEntries(new FormData(form)) });
    };
  });
};
