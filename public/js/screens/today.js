import { sampleDays } from '../sample-data.js';
import { computeNet } from '../lib/calc.js';

const QUICK_FARES = [15, 20, 30, 50, 100, 150];
const day = sampleDays[0];

export const showToday = (view) => {
  view.innerHTML = `
    <section class="card">
      <p class="muted">Take-home</p>
      <p class="total">₱${computeNet(day)}</p>
    </section>
    <h2>Add fare</h2>
    <div class="grid">
      ${QUICK_FARES.map((amount) => `<button data-amount="${amount}">₱${amount}</button>`).join('')}
    </div>
    <h2>Entries</h2>
    <section class="card">
      ${day.entries.map(({ type, category, amount }) =>
        `<div class="row"><span>${category ?? type}</span><strong>₱${amount}</strong></div>`).join('')}
    </section>`;

  view.querySelectorAll('[data-amount]').forEach((button) => {
    button.onclick = () => {
      day.entries.push({ type: 'fare', amount: Number(button.dataset.amount) });
      showToday(view);
    };
  });
};
