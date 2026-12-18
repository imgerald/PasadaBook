import { el, field, onSubmit } from './dom.js';
import { computeNet } from '../lib/calc.js';
import { peso, longDate } from '../lib/format.js';

const presetButton = (label, value, onPreset) =>
  el('button', {
    type: 'button',
    className: 'filter-preset',
    'aria-pressed': 'false',
    onclick: () => onPreset(value),
  }, label);

export const historyView = ({ onFilter, onPreset, onOpen }) => {
  const presetOptions = [
    { label: 'This Week', value: 'week' },
    { label: 'This Month', value: 'month' },
    { label: 'Custom Date', value: 'custom' },
  ];
  const presets = presetOptions.map(({ label, value }) => presetButton(label, value, onPreset));
  const from = el('input', { name: 'from', type: 'date' });
  const to = el('input', { name: 'to', type: 'date' });
  const results = el('div', { className: 'history-results' });
  const form = el('form', { className: 'card history-filter', onsubmit: onSubmit(onFilter) },
    el('div', { className: 'history-filter-heading' },
      el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
        el('path', { d: 'M6 3h12v18l-3-2-3 2-3-2-3 2-3 2zM9 8h6M9 12h6' }),
        el('path', { d: 'M15 15h.01' })),
      el('h2', {}, 'Filter by Date')),
    el('div', { className: 'filter-presets' }, presets),
    el('div', { className: 'history-date-fields' },
      field('From', from),
      field('To', to)),
    el('button', { className: 'history-filter-apply' },
      el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
        el('circle', { cx: 10.8, cy: 10.8, r: 6.5 }),
        el('path', { d: 'm16 16 4 4' })),
      el('span', {}, 'Apply Filter')));
  const nodes = [el('h2', {}, 'History'), form, results];

  const setPreset = (preset) => {
    presets.forEach((button, index) => {
      const active = presetOptions[index].value === preset;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  };

  const update = ({ days, range, preset }) => {
    if (range) {
      from.value = range.from ?? '';
      to.value = range.to ?? '';
    }
    if (preset) setPreset(preset);
    if (days) {
      const rows = days.length === 0
        ? [el('p', { className: 'muted' }, 'No records found.')]
        : days.map((day) =>
          el('div', { className: 'card row history-row' },
            el('span', {}, longDate(day.date)),
            el('strong', { className: computeNet(day) < 0 ? 'negative' : '' }, peso(computeNet(day))),
            el('button', { className: 'link', onclick: () => onOpen(day.date) }, 'Open')));
      results.replaceChildren(...rows);
    }
  };

  return { nodes, form, setPreset, update };
};
