import { sampleDays } from '../sample-data.js';

export const showHistory = (view) => {
  view.innerHTML = `
    <h2>History</h2>
    ${sampleDays.map(({ date, entries }) => `
      <div class="card row"><span>${date}</span><strong>${entries.length} entries</strong></div>`).join('')}`;
};
