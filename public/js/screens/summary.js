import { sampleDays } from '../sample-data.js';

export const showSummary = (view) => {
  const entries = sampleDays.flatMap((day) => day.entries);

  view.innerHTML = `
    <h2>Summary</h2>
    <section class="card">
      <div class="row"><span>Days worked</span><strong>${sampleDays.length}</strong></div>
      <div class="row"><span>Entries recorded</span><strong>${entries.length}</strong></div>
    </section>`;
};
