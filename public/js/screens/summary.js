import { sampleDays } from '../sample-data.js';
import { summarize } from '../lib/calc.js';
import { weekRange } from '../lib/date.js';
import { peso } from '../lib/format.js';

const row = (label, value) => `<div class="row"><span>${label}</span><strong>${value}</strong></div>`;

export const showSummary = (view) => {
  // The week of the newest sample record.
  const { from, to } = weekRange(sampleDays[0].date);
  const week = summarize(sampleDays.filter((day) => day.date >= from && day.date <= to));

  view.innerHTML = `
    <h2>Weekly summary</h2>
    <section class="card">
      <p class="total">${peso(week.net)}</p>
      ${row('Days worked', week.daysWorked)}
      ${row('Fares', peso(week.fares))}
      ${row('Expenses', peso(week.expenses))}
      ${row('Boundary', peso(week.boundary))}
      ${row('Average per day', peso(week.averageNet))}
      ${row('Fuel share of expenses', `${week.fuelShare}%`)}
    </section>`;
};
