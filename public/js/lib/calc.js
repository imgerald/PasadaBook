// Pure functions only: no DOM, no network. Used by both browser and server.
// Money is added in centavos to avoid errors such as 0.1 + 0.2 !== 0.3.
const cents = (pesos) => Math.round(pesos * 100);

export const sumEntries = (entries, type, category) =>
  entries
    .filter((e) => e.type === type && (!category || e.category === category))
    .reduce((sum, e) => sum + cents(e.amount), 0) / 100;

export const computeNet = ({ entries = [], boundary = 0 }) =>
  (cents(sumEntries(entries, 'fare')) - cents(sumEntries(entries, 'expense')) - cents(boundary)) / 100;

// How much of the boundary is still not covered by fares.
export const boundaryShortfall = ({ entries = [], boundary = 0 }) =>
  Math.max(0, cents(boundary) - cents(sumEntries(entries, 'fare'))) / 100;

export const goalProgress = (net, goal) =>
  goal > 0 ? Math.min(100, Math.max(0, Math.round((net / goal) * 100))) : 0;

export const summarize = (days) => {
  const rows = days.map((day) => ({ date: day.date, net: computeNet(day) }));
  const entries = days.flatMap((day) => day.entries);
  const fares = sumEntries(entries, 'fare');
  const expenses = sumEntries(entries, 'expense');
  const fuel = sumEntries(entries, 'expense', 'fuel');
  const boundary = days.reduce((sum, d) => sum + cents(d.boundary), 0) / 100;
  const net = rows.reduce((sum, r) => sum + cents(r.net), 0) / 100;

  return {
    daysWorked: days.length,
    fares,
    expenses,
    boundary,
    net,
    averageNet: days.length ? Math.round(cents(net) / days.length) / 100 : 0,
    fuelShare: expenses ? Math.round((fuel / expenses) * 100) : 0,
    bestDay: rows.reduce((best, r) => (!best || r.net > best.net ? r : best), null),
  };
};
