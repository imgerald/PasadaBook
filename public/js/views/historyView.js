import { el, field, onSubmit } from './dom.js';
import { computeNet } from '../lib/calc.js';
import { peso, longDate } from '../lib/format.js';

const presetButton = (label, value, preset, onPreset) =>
  el('button', {
    type: 'button',
    className: `filter-preset${preset === value ? ' active' : ''}`,
    'aria-pressed': String(preset === value),
    onclick: () => onPreset(value),
  }, label);

export const historyView = ({ days, range, preset, onFilter, onPreset, onOpen }) => [
  el('h2', {}, 'History'),
  el('form', { className: 'card history-filter', onsubmit: onSubmit(onFilter) },
    el('div', { className: 'history-filter-heading' },
      el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
        el('path', { d: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6' }),
        el('path', { d: 'M15 15h.01' })),
      el('h2', {}, 'Filter by Date')),
    el('div', { className: 'filter-presets' },
      presetButton('This Week', 'week', preset, onPreset),
      presetButton('This Month', 'month', preset, onPreset),
      presetButton('Custom Date', 'custom', preset, onPreset)),
    el('div', { className: 'history-date-fields' },
      field('From', el('input', { name: 'from', type: 'date', value: range.from ?? '' })),
      field('To', el('input', { name: 'to', type: 'date', value: range.to ?? '' }))),
    el('button', { className: 'history-filter-apply' },
      el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
        el('circle', { cx: 10.8, cy: 10.8, r: 6.5 }),
        el('path', { d: 'm16 16 4 4' })),
      el('span', {}, 'Apply Filter'))),
  days.length === 0 && el('p', { className: 'muted' }, 'No records found.'),
  days.map((day) =>
    el('div', { className: 'card row history-row' },
      el('span', {}, longDate(day.date)),
      el('strong', { className: computeNet(day) < 0 ? 'negative' : '' }, peso(computeNet(day))),
      el('button', { className: 'link', onclick: () => onOpen(day.date) }, 'Open'))),
];
