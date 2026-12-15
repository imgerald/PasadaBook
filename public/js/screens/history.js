import { sampleDays } from '../sample-data.js';
import { computeNet } from '../lib/calc.js';
import { peso, longDate } from '../lib/format.js';

export const showHistory = (view) => {
  view.innerHTML = `
    <h2>History</h2>
    ${sampleDays.map((day) => `
      <div class="card row"><span>${longDate(day.date)}</span><strong>${peso(computeNet(day))}</strong></div>`).join('')}`;
};
