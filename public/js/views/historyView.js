import { el, field, onSubmit } from './dom.js';
import { computeNet } from '../lib/calc.js';
import { peso, longDate } from '../lib/format.js';

export const historyView = ({ days, range, onFilter, onOpen }) => [
  el('h2', {}, 'History'),
  el('form', { className: 'card', onsubmit: onSubmit(onFilter) },
    field('From', el('input', { name: 'from', type: 'date', value: range.from ?? '' })),
    field('To', el('input', { name: 'to', type: 'date', value: range.to ?? '' })),
    el('button', {}, 'Filter')),
  days.length === 0 && el('p', { className: 'muted' }, 'No records found.'),
  days.map((day) =>
    el('div', { className: 'card row' },
      el('span', {}, longDate(day.date)),
      el('strong', { className: computeNet(day) < 0 ? 'negative' : '' }, peso(computeNet(day))),
      el('button', { className: 'link', onclick: () => onOpen(day.date) }, 'Open'))),
];
