import { el, field, row, onSubmit } from './dom.js';
import { computeNet, sumEntries, goalProgress } from '../lib/calc.js';
import { peso, longDate } from '../lib/format.js';
import { CATEGORIES } from '../lib/validate.js';

const QUICK_FARES = [15, 20, 30, 50, 100, 150];
const MAINTENANCE_SAVING = 50;
const capital = (text) => text[0].toUpperCase() + text.slice(1);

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
    el('h2', { className: 'greeting' }, `${greeting}, ${user.username}!`),
    datePicker(date, today, onDate));
};

const startCard = ({ user, onStart }) =>
  el('form', { className: 'card', noValidate: true, onsubmit: onSubmit(onStart) },
    el('p', { className: 'muted' }, 'No record for this date yet.'),
    user.driverType === 'renter' && field('Boundary for this day (0 if waived)',
      el('input', { name: 'boundary', type: 'number', inputMode: 'decimal', value: user.boundary })),
    el('button', {}, 'Start day'),
  );

const totalsCard = (user, day) => {
  const net = computeNet(day);
  const fares = sumEntries(day.entries, 'fare');
  const expenses = sumEntries(day.entries, 'expense');
  const goalPercent = goalProgress(net, user.goal);
  return el('section', { className: 'card earnings-card' },
    el('div', { className: 'earnings-heading' },
      el('span', {}, 'TAKE-HOME EARNINGS')),
    el('p', { className: 'earnings-caption' }, `Today · ${longDate(day.date)}`),
    el('p', { className: `earnings-total ${net < 0 ? 'negative' : 'positive'}` }, peso(net)),
    el('div', { className: 'earnings-metrics' },
      metric('Fares', peso(fares), 'positive'),
      metric('Expenses', peso(expenses), 'expense'),
      user.driverType === 'renter' && metric('Boundary', peso(day.boundary)),
      user.driverType === 'owner' && user.goal > 0 && metric('Goal', `${goalPercent}%`)),
    user.goal > 0 && el('div', { className: 'earnings-goal' },
      el('div', { className: 'row' },
        el('span', {}, 'Goal'),
        el('strong', {}, `${goalPercent}% of ${peso(user.goal)}`)),
      el('progress', { max: 100, value: goalPercent, 'aria-label': 'Goal progress' })),
    user.driverType === 'owner' && net > MAINTENANCE_SAVING &&
      el('p', { className: 'earnings-tip' }, `Tip: set aside ${peso(MAINTENANCE_SAVING)} for maintenance.`),
  );
};

const metric = (label, value, tone = '') =>
  el('div', { className: `earnings-metric ${tone}` },
    el('span', {}, label),
    el('strong', {}, value));

const entryForms = ({ onFare, onQuickFare, onExpense }) => [
  el('h2', {}, 'Add fare'),
  el('div', { className: 'grid fare-grid' },
    QUICK_FARES.map((amount) => el('button', { onclick: () => onQuickFare({ amount }) }, `₱${amount}`))),
  el('form', { className: 'inline', noValidate: true, onsubmit: onSubmit(onFare) },
    el('input', { name: 'amount', type: 'number', inputMode: 'decimal', placeholder: 'Other amount', ariaLabel: 'Other fare amount' }),
    el('button', {}, 'Add fare')),
  el('h2', { className: 'expense-title' }, 'Add expense'),
  el('form', { className: 'card expense-form', noValidate: true, onsubmit: onSubmit(onExpense) },
    el('fieldset', { className: 'expense-categories' },
      el('legend', { className: 'visually-hidden' }, 'Expense category'),
      CATEGORIES.map((category, index) =>
        el('label', { className: 'expense-category' },
          el('input', {
            type: 'radio', name: 'category', value: category, checked: index === 0,
          }),
          el('span', {}, capital(category)))),
    ),
    el('div', { className: 'expense-entry-row' },
      el('label', { className: 'expense-amount-field' },
        el('span', { 'aria-hidden': 'true' }, '₱'),
        el('input', {
          name: 'amount', type: 'number', inputMode: 'decimal',
          placeholder: 'Enter expense amount', ariaLabel: 'Expense amount',
        })),
      el('button', { type: 'submit' },
        el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
          el('path', { d: 'M12 5v14M5 12h14' })),
        el('span', {}, 'Add'))),
  ),
];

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
      el('h2', {}, 'Recent entries'),
      el('div', { className: 'recent-entry-actions' },
        !day.closed && el('button', {
          className: 'undo-last-icon',
          type: 'button',
          disabled: !last,
          ariaLabel: 'Undo last entry',
          title: 'Undo last entry',
          onclick: () => onRemove(last),
        },
        el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
          el('path', { d: 'M9 14 4 9l5-5M4 9h9a7 7 0 0 1 0 14h-1' }))),
        el('a', { className: 'view-all-link', href: '#entries' }, `View all (${day.entries.length}) ›`))),
    day.entries.length === 0 && el('p', { className: 'muted' }, 'Nothing added yet.'),
    entryRows(day, day.entries.slice(-5).reverse(), onRemove));
};

export const dayView = (props) => {
  const { user, day, date, today, onDate, onRemove, onToggleClosed, onDeleteDay } = props;
  if (!day) return [dayHeading(user, date, today, onDate), startCard(props)];
  return [
    dayHeading(user, date, today, onDate),
    totalsCard(user, day),
    day.closed ? el('p', { className: 'muted' }, 'This day is closed.') : entryForms(props),
    recentEntries(day, onRemove),
    el('button', { className: 'wide', onclick: onToggleClosed }, day.closed ? 'Reopen day' : 'End day'),
    el('button', { className: 'danger wide', onclick: onDeleteDay }, 'Delete day'),
  ];
};
