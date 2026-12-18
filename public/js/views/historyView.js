import { el, field, onSubmit } from './dom.js';
import { computeNet, sumEntries, goalProgress } from '../lib/calc.js';
import { peso, longDate } from '../lib/format.js';

const PAGE_SIZE = 10;

const presetButton = (label, value, onPreset) =>
  el('button', {
    type: 'button',
    className: 'filter-preset',
    'aria-pressed': 'false',
    onclick: () => onPreset(value),
  }, label);

export const historyView = ({ user, onFilter, onPreset, onOpen }) => {
  const goalTarget = user?.goal > 0 ? user.goal : 500;
  const presetOptions = [
    { label: 'This Week', value: 'week' },
    { label: 'This Month', value: 'month' },
    { label: 'Custom Date', value: 'custom' },
  ];
  const presets = presetOptions.map(({ label, value }) => presetButton(label, value, onPreset));
  const from = el('input', { name: 'from', type: 'date' });
  const to = el('input', { name: 'to', type: 'date' });
  const kpiStrip = el('section', { className: 'kpi-row history-kpis', 'aria-label': 'History summary metrics' });
  const results = el('section', { className: 'card history-table-card' });

  const form = el('form', { className: 'card history-filter', onsubmit: onSubmit(onFilter) },
    el('div', { className: 'history-filter-heading' },
      el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
        el('path', { d: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6' }),
        el('path', { d: 'M15 15h.01' })),
      el('h2', { className: 'card-title' }, 'Filter by Date')),
    el('div', { className: 'filter-presets' }, presets),
    el('div', { className: 'history-filter-controls' },
      el('div', { className: 'history-date-fields' },
        field('From', from),
        field('To', to)),
      el('button', { className: 'history-filter-apply', type: 'submit' },
        el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
          el('circle', { cx: 10.8, cy: 10.8, r: 6.5 }),
          el('path', { d: 'm16 16 4 4' })),
        el('span', {}, 'Apply Filter'))));

  const nodes = [
    el('h2', { className: 'page-title' }, 'History'),
    kpiStrip,
    form,
    results,
  ];

  let allDays = [];
  let currentPage = 1;

  const setPreset = (preset) => {
    presets.forEach((button, index) => {
      const active = presetOptions[index].value === preset;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  };

  const renderKpis = (days) => {
    let totalFares = 0;
    let totalExpenses = 0;
    let netTakeHome = 0;
    let fareCount = 0;
    let expenseCount = 0;

    for (const day of days) {
      totalFares += sumEntries(day.entries, 'fare');
      totalExpenses += sumEntries(day.entries, 'expense');
      netTakeHome += computeNet(day);
      for (const entry of day.entries) {
        if (entry.type === 'fare') fareCount += 1;
        else expenseCount += 1;
      }
    }

    kpiStrip.replaceChildren(
      el('div', { className: 'card kpi-card' },
        el('span', { className: 'kpi-label-muted' }, 'Total Fares'),
        el('strong', { className: 'kpi-value' }, peso(totalFares)),
        el('span', { className: 'kpi-sub' }, `${fareCount} ${fareCount === 1 ? 'fare' : 'fares'} logged`)),
      el('div', { className: 'card kpi-card' },
        el('span', { className: 'kpi-label-muted' }, 'Total Expenses'),
        el('strong', { className: 'kpi-value' }, peso(totalExpenses)),
        el('span', { className: 'kpi-sub' }, `${expenseCount} ${expenseCount === 1 ? 'expense' : 'expenses'} logged`)),
      el('div', { className: 'card kpi-card' },
        el('span', { className: 'kpi-label-muted' }, 'Net Take-Home'),
        el('strong', { className: `kpi-value ${netTakeHome < 0 ? 'negative' : 'net-highlight'}` }, peso(netTakeHome)),
        el('span', { className: 'kpi-sub' }, 'After expenses & boundary')),
      el('div', { className: 'card kpi-card' },
        el('span', { className: 'kpi-label-muted' }, 'Recorded Days'),
        el('strong', { className: 'kpi-value' }, `${days.length} ${days.length === 1 ? 'Active Day' : 'Active Days'}`),
        el('span', { className: 'kpi-sub' }, 'In selected range')),
    );
  };

  const renderTable = () => {
    const total = allDays.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    currentPage = Math.min(Math.max(1, currentPage), totalPages);
    const startIdx = (currentPage - 1) * PAGE_SIZE;
    const pageDays = allDays.slice(startIdx, startIdx + PAGE_SIZE);

    const heading = el('h2', { className: 'card-title' }, 'Detailed Shift & Transaction History');

    if (total === 0) {
      results.replaceChildren(
        heading,
        el('p', { className: 'muted' }, 'No records found for this date range.'));
      return;
    }

    const table = el('div', { className: 'history-table-wrap' },
      el('table', { className: 'history-table' },
        el('thead', {},
          el('tr', {},
            el('th', {}, 'Date'),
            el('th', {}, 'Total Fares'),
            el('th', {}, 'Total Expenses'),
            el('th', {}, 'Net Earnings'),
            el('th', {}, 'Goal Progress'),
            el('th', {}, 'Status'),
            el('th', {}, 'Actions'))),
        el('tbody', {},
          pageDays.map((day) => {
            const fares = sumEntries(day.entries, 'fare');
            const expenses = sumEntries(day.entries, 'expense');
            const net = computeNet(day);
            const pct = goalProgress(net, goalTarget);
            const goalText = pct >= 100
              ? `100% (${peso(goalTarget)})`
              : `${pct}% of ${peso(goalTarget)}`;
            return el('tr', {},
              el('td', { 'data-label': 'Date' }, longDate(day.date)),
              el('td', { 'data-label': 'Total Fares' }, peso(fares)),
              el('td', { 'data-label': 'Total Expenses' }, peso(expenses)),
              el('td', { 'data-label': 'Net Earnings', className: net < 0 ? 'negative' : '' }, peso(net)),
              el('td', { 'data-label': 'Goal Progress' }, goalText),
              el('td', { 'data-label': 'Status' },
                el('span', { className: `status-badge ${day.closed ? 'completed' : 'open'}` },
                  day.closed ? 'Completed' : 'Open')),
              el('td', { 'data-label': 'Actions' },
                el('button', { type: 'button', className: 'history-open-btn', onclick: () => onOpen(day.date) }, 'Open')));
          }))));

    const footer = el('div', { className: 'history-pagination' },
      el('span', { className: 'muted' }, `Showing ${startIdx + 1}–${startIdx + pageDays.length} of ${total} entries`),
      el('div', { className: 'pagination-controls' },
        el('button', {
          type: 'button',
          className: 'pagination-btn',
          disabled: currentPage <= 1,
          onclick: () => { currentPage -= 1; renderTable(); },
        }, '‹ Previous'),
        el('span', { className: 'pagination-page', 'aria-current': 'page' }, String(currentPage)),
        el('button', {
          type: 'button',
          className: 'pagination-btn',
          disabled: currentPage >= totalPages,
          onclick: () => { currentPage += 1; renderTable(); },
        }, 'Next ›')));

    results.replaceChildren(heading, table, footer);
  };

  const update = ({ days, range, preset }) => {
    if (range) {
      from.value = range.from ?? '';
      to.value = range.to ?? '';
    }
    if (preset) setPreset(preset);
    if (days) {
      allDays = days;
      currentPage = 1;
      renderKpis(days);
      renderTable();
    }
  };

  return { nodes, form, setPreset, update };
};
