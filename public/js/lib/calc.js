// Pure functions only: no DOM, no network. Used by both browser and server.
// Money is added in centavos to avoid errors such as 0.1 + 0.2 !== 0.3.
const cents = (pesos) => Math.round(pesos * 100);

export const sumEntries = (entries, type, category) =>
  entries
    .filter((e) => e.type === type && (!category || e.category === category))
    .reduce((sum, e) => sum + cents(e.amount), 0) / 100;

export const computeNet = ({ entries = [], boundary = 0 }) =>
  (cents(sumEntries(entries, 'fare')) - cents(sumEntries(entries, 'expense')) - cents(boundary)) / 100;

