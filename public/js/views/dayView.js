import { el, field, onSubmit } from './dom.js';
import { computeNet, sumEntries, goalProgress } from '../lib/calc.js';
import { peso, longDate, formatName } from '../lib/format.js';
import { CATEGORIES } from '../lib/validate.js';

const QUICK_FARES = [15, 20, 30, 50, 100, 150];
const capital = (text) => (text ? text[0].toUpperCase() + text.slice(1) : '');

const datePicker = (date, today, onDate) => {
  const input = el('input', {
    type: 'date', value: date, max: today, 'aria-label': 'Select date',
    onchange: (e) => onDate(e.target.value),
  });
  return el('label', {
    className: 'day-date-picker',
    onclick: (event) => {
      if (typeof input.showPicker === 'function') {
        event.preventDefault();
        input.showPicker();
      }
    },
  },
  el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
    el('rect', { x: 4, y: 5, width: 16, height: 15, rx: 2 }),
    el('path', { d: 'M8 3v4M16 3v4M4 10h16' })),
  input);
};

const dayHeading = (user, date, today, onDate) => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  return el('section', { className: 'day-topbar' },
    el('div', { className: 'greeting-block' },
      el('h2', { className: 'greeting' }, `${greeting}, ${formatName(user.username)}!`),
      el('p', { className: 'greeting-date' }, longDate(date))),
    datePicker(date, today, onDate));
};

const startCard = ({ user, onStart }) =>
  el('form', { className: 'card', noValidate: true, onsubmit: onSubmit(onStart) },
    el('p', { className: 'muted' }, 'No record for this date yet.'),
    user.driverType === 'renter' && field('Boundary for this day (0 if waived)',
      el('input', { name: 'boundary', type: 'number', inputMode: 'decimal', value: user.boundary })),
    el('button', {}, 'Start day'));

const kpiRow = (user, day) => {
  const net = computeNet(day);
  const fares = sumEntries(day.entries, 'fare');
  const expenses = sumEntries(day.entries, 'expense');
  const fareCount = day.entries.filter((e) => e.type === 'fare').length;
  const expenseCount = day.entries.filter((e) => e.type === 'expense').length;
  const goalTarget = user.goal > 0 ? user.goal : 500;
  const goalPercent = goalProgress(net, goalTarget);
  const remaining = Math.max(0, goalTarget - Math.max(0, net));
  const ringCircumference = 2 * Math.PI * 18;
  const ringOffset = ringCircumference * (1 - Math.min(100, goalPercent) / 100);

  return el('section', { className: 'kpi-row', 'aria-label': 'Daily summary metrics' },
    el('div', { className: 'card kpi-card' },
      el('span', { className: 'kpi-label' }, 'TAKE-HOME EARNINGS'),
      el('div', { className: 'kpi-main-row' },
        el('strong', { className: `kpi-value ${net < 0 ? 'negative' : ''}` }, peso(net)),
        el('span', { className: 'kpi-trend-badge' }, '↗ Trend')),
      el('span', { className: 'kpi-sub' }, `Today: ${longDate(day.date)}`)),

    el('div', { className: 'card kpi-card' },
      el('div', { className: 'kpi-head-row' },
        el('span', { className: 'kpi-label-muted' }, 'Fares Logged'),
        el('span', { className: 'kpi-icon-badge', 'aria-hidden': 'true' },
          el('svg', { viewBox: '0 0 24 24' },
            el('rect', { x: 5, y: 3, width: 14, height: 18, rx: 2 }),
            el('path', { d: 'M9 7h6M9 11h6M9 15h4' })))),
      el('strong', { className: 'kpi-value' }, peso(fares)),
      el('span', { className: 'kpi-sub' }, `${fareCount} ${fareCount === 1 ? 'trip' : 'trips'} today`)),

    el('div', { className: 'card kpi-card' },
      el('div', { className: 'kpi-head-row' },
        el('span', { className: 'kpi-label-muted' }, 'Total Expenses'),
        el('span', { className: 'kpi-icon-badge', 'aria-hidden': 'true' },
          el('svg', { viewBox: '0 0 24 24' },
            el('path', { d: 'M4 19V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v14M15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3' })))),
      el('strong', { className: 'kpi-value' }, peso(expenses)),
      el('span', { className: 'kpi-sub' }, `${expenseCount} ${expenseCount === 1 ? 'expense' : 'expenses'} today`)),

    el('div', { className: 'card kpi-card' },
      el('div', { className: 'kpi-goal-wrap' },
        el('div', { className: 'kpi-goal-text' },
          el('span', { className: 'kpi-label-muted' }, 'Daily Goal Progress'),
          el('strong', { className: 'kpi-goal-value' }, `${goalPercent}% of ${peso(goalTarget)}`)),
        el('svg', { className: 'kpi-ring', viewBox: '0 0 44 44', 'aria-hidden': 'true' },
          el('circle', { className: 'kpi-ring-bg', cx: 22, cy: 22, r: 18 }),
          el('circle', {
            className: 'kpi-ring-fill',
            cx: 22, cy: 22, r: 18,
            'stroke-dasharray': String(ringCircumference),
            'stroke-dashoffset': String(ringOffset),
          }))),
      el('progress', { max: 100, value: goalPercent, 'aria-label': 'Goal progress' }),
      el('span', { className: 'kpi-sub' }, `${peso(remaining)} to target`)));
};

const entryForms = ({ onFare, onQuickFare, onExpense }) => el('div', { className: 'bento-forms' },
  el('section', { className: 'card fare-card' },
    el('h2', { className: 'card-title' }, 'Add Fare'),
    el('div', { className: 'grid fare-grid' },
      QUICK_FARES.map((amount) => el('button', { type: 'button', onclick: () => onQuickFare({ amount }) }, `₱${amount}`))),
    el('form', { className: 'inline fare-custom-form', noValidate: true, onsubmit: onSubmit(onFare) },
      el('input', { name: 'amount', type: 'number', inputMode: 'decimal', placeholder: 'Enter custom amount', ariaLabel: 'Other fare amount' }),
      el('button', { type: 'submit' }, '+ Add Fare'))),
  el('section', { className: 'card expense-card' },
    el('h2', { className: 'card-title' }, 'Add Expense'),
    el('form', { className: 'expense-form', noValidate: true, onsubmit: onSubmit(onExpense) },
      el('fieldset', { className: 'expense-categories' },
        el('legend', { className: 'visually-hidden' }, 'Expense category'),
        CATEGORIES.map((category, index) =>
          el('label', { className: 'expense-category' },
            el('input', {
              type: 'radio', name: 'category', value: category, checked: index === 0,
            }),
            el('span', {}, capital(category))))),
      el('label', { className: 'expense-amount-field' },
        el('span', { 'aria-hidden': 'true' }, '₱'),
        el('input', {
          name: 'amount', type: 'number', inputMode: 'decimal',
          placeholder: 'Enter expense amount', ariaLabel: 'Expense amount',
        })),
      el('input', {
        name: 'note', type: 'text',
        placeholder: 'Optional description (optional)', ariaLabel: 'Optional description',
      }),
      el('button', { type: 'submit', className: 'wide' }, '+ Add Expense'))));

export const entryRows = (day, entries, onRemove) =>
  entries.map((entry) =>
    el('div', {
      className: `row entry-row${day.closed ? ' closed-entry-row' : ''} ${entry.type === 'fare' ? 'entry-positive' : 'entry-expense'}`,
    },
    el('span', {}, entry.type === 'fare' ? 'Fare' : capital(entry.category)),
    el('strong', {}, `${entry.type === 'fare' ? '+' : '−'}${peso(entry.amount)}`),
    !day.closed && el('button', {
      className: 'remove-entry',
      type: 'button',
      ariaLabel: `Remove ${entry.type === 'fare' ? 'fare' : capital(entry.category)}`,
      title: 'Remove entry',
      onclick: () => onRemove(entry),
    },
    el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
      el('path', { d: 'M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3' })))));

const recentEntries = (day, onRemove) => {
  const last = day.entries.at(-1);
  return el('section', { className: 'card recent-entries' },
    el('div', { className: 'recent-entries-heading' },
      el('h2', { className: 'card-title' }, 'Recent Entries'),
      !day.closed && el('button', {
        className: 'undo-last-icon',
        type: 'button',
        disabled: !last,
        ariaLabel: 'Undo last entry',
        title: 'Undo last entry',
        onclick: () => onRemove(last),
      },
      el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
        el('path', { d: 'M9 14 4 9l5-5M4 9h9a7 7 0 0 1 0 14h-1' })))),
    el('div', { className: 'entries-table-head', 'aria-hidden': 'true' },
      el('span', {}, 'Time'),
      el('span', {}, 'Type'),
      el('span', {}, 'Category/Route'),
      el('span', {}, 'Amount'),
      el('span', {}, 'Action')),
    day.entries.length === 0
      ? el('div', { className: 'entries-empty' },
        el('svg', { className: 'entries-empty-icon', viewBox: '0 0 64 48', 'aria-hidden': 'true' },
          el('rect', { x: 8, y: 18, width: 26, height: 14, rx: 4 }),
          el('circle', { cx: 14, cy: 36, r: 5 }),
          el('circle', { cx: 30, cy: 36, r: 5 }),
          el('rect', { x: 38, y: 10, width: 18, height: 24, rx: 3 }),
          el('path', { d: 'M42 17h10M42 22h10M42 27h7' })),
        el('strong', {}, 'No entries added today.'),
        el('p', { className: 'muted' }, 'Tap add fare or add expense to get started.'))
      : entryRows(day, day.entries.slice(-5).reverse(), onRemove),
    el('div', { className: 'entries-footer' },
      el('a', { className: 'view-all-link', href: '#entries' }, `View all (${day.entries.length})`)));
};

const analyticsCard = (user, day) => {
  const fares = sumEntries(day.entries, 'fare');
  const fuel = day.entries.filter((e) => e.type === 'expense' && e.category === 'fuel').reduce((s, e) => s + e.amount, 0);
  const food = day.entries.filter((e) => e.type === 'expense' && e.category === 'food').reduce((s, e) => s + e.amount, 0);
  const fuelFoodTotal = fuel + food;
  const fuelPct = fuelFoodTotal > 0 ? Math.round((fuel / fuelFoodTotal) * 100) : 50;
  const net = computeNet(day);
  const goalTarget = user.goal > 0 ? user.goal : 500;
  const goalPct = goalProgress(net, goalTarget);

  return el('aside', { className: 'bento-analytics' },
    el('section', { className: 'card analytics-card' },
      el('h2', { className: 'card-title' }, "Today's Analytics"),
      el('div', { className: 'analytics-block' },
        el('div', { className: 'analytics-label' },
          el('span', {}, 'Fares Logged'),
          el('strong', {}, peso(fares))),
        el('progress', { max: Math.max(goalTarget, fares, 1), value: fares, 'aria-label': 'Fares logged' })),
      el('div', { className: 'analytics-block' },
        el('div', { className: 'analytics-label' },
          el('span', {}, 'Fuel vs Food'),
          el('strong', {}, `${peso(fuel)} / ${peso(food)}`)),
        el('div', { className: 'split-bar', role: 'img', 'aria-label': `Fuel ${fuelPct}% vs Food ${100 - fuelPct}%` },
          el('span', { className: 'split-bar-primary', style: `width: ${fuelPct}%` }))),
      el('div', { className: 'analytics-block' },
        el('div', { className: 'analytics-label' },
          el('span', {}, 'Daily Target Progress'),
          el('strong', {}, `${goalPct}% / ${peso(goalTarget)}`)),
        el('progress', { max: 100, value: goalPct, 'aria-label': 'Daily target progress' })),
      el('div', { className: 'analytics-label analytics-shift' },
        el('span', {}, 'Shift Active Hours'),
        el('strong', {}, day.entries.length > 0 ? `${Math.max(1, day.entries.length)}h 0m` : '0h 0m'))),
    el('section', { className: 'card quick-tools-card' },
      el('h2', { className: 'card-title' }, 'Quick Tools & Reference'),
      el('ul', { className: 'quick-tools-list' },
        el('li', {}, el('a', { href: '#summary' }, 'Trip Calculator')),
        el('li', {}, el('a', { href: '#settings' }, 'Boundary Tracker')))));
};

export const dayView = (props) => {
  const { user, day, date, today, onDate, onRemove, onToggleClosed, onDeleteDay } = props;
  if (!day) return [dayHeading(user, date, today, onDate), startCard(props)];
  return [
    dayHeading(user, date, today, onDate),
    kpiRow(user, day),
    el('div', { className: 'today-bento' },
      day.closed
        ? el('div', { className: 'bento-forms' }, el('section', { className: 'card' }, el('p', { className: 'muted' }, 'This day is closed.')))
        : entryForms(props),
      el('div', { className: 'bento-entries' },
        recentEntries(day, onRemove),
        el('div', { className: 'card day-actions-card' },
          el('button', { className: 'wide', onclick: onToggleClosed }, day.closed ? 'Reopen Day' : 'End Day'),
          el('button', { className: 'danger wide', onclick: onDeleteDay }, 'Delete Day'))),
      analyticsCard(user, day)),
  ];
};
