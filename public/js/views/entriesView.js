import { el } from './dom.js';
import { entryRows } from './dayView.js';

const filterButton = (label, value, filter, onFilter) =>
  el('button', {
    type: 'button',
    className: `filter-preset${filter === value ? ' active' : ''}`,
    'aria-pressed': String(filter === value),
    onclick: () => onFilter(value),
  }, label);

export const entriesView = ({ day, filter, onFilter, onRemove }) => {
  if (!day) return [
    el('a', { className: 'entries-back', href: '#today' }, '‹ Back'),
    el('p', { className: 'muted' }, 'No record for this date yet.'),
  ];

  const entries = day.entries
    .filter((entry) => filter === 'all' || entry.type === filter)
    .slice()
    .reverse();

  return [
    el('a', { className: 'entries-back', href: '#today' }, '‹ Back'),
    el('section', { className: 'card full-entries' },
      el('h2', {}, `All entries (${day.entries.length})`),
      el('div', { className: 'full-entries-filters' },
        filterButton('All', 'all', filter, onFilter),
        filterButton('Fares', 'fare', filter, onFilter),
        filterButton('Expenses', 'expense', filter, onFilter)),
      entries.length === 0 && el('p', { className: 'muted' }, 'No entries in this filter.'),
      entryRows(day, entries, onRemove)),
  ];
};
