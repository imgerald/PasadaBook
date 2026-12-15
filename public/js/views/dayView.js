import { el, field, select, row, onSubmit } from './dom.js';
import { computeNet, sumEntries, boundaryShortfall, goalProgress } from '../lib/calc.js';
import { peso, longDate } from '../lib/format.js';
import { CATEGORIES } from '../lib/validate.js';

const QUICK_FARES = [15, 20, 30, 50, 100, 150];
const MAINTENANCE_SAVING = 50;
const capital = (text) => text[0].toUpperCase() + text.slice(1);

const datePicker = (date, today, onDate) =>
  field('Date', el('input', {
    type: 'date', value: date, max: today, onchange: (e) => onDate(e.target.value),
  }));

const startCard = ({ user, onStart }) =>
  el('form', { className: 'card', noValidate: true, onsubmit: onSubmit(onStart) },
    el('p', { className: 'muted' }, 'No record for this date yet.'),
    user.driverType === 'renter' && field('Boundary for this day (0 if waived)',
      el('input', { name: 'boundary', type: 'number', inputMode: 'decimal', value: user.boundary })),
    el('button', {}, 'Start day'),
  );

const totalsCard = (user, day) => {
  const net = computeNet(day);
  const shortfall = boundaryShortfall(day);
  return el('section', { className: 'card' },
    el('p', { className: 'muted' }, `Take-home, ${longDate(day.date)}`),
    el('p', { className: `total ${net < 0 ? 'negative' : ''}` }, peso(net)),
    row('Fares', peso(sumEntries(day.entries, 'fare'))),
    row('Expenses', peso(sumEntries(day.entries, 'expense'))),
    user.driverType === 'renter' && [
      row('Boundary', peso(day.boundary)),
      el('p', { className: 'muted' },
        shortfall ? `${peso(shortfall)} more in fares to cover boundary.` : 'Boundary is covered.'),
    ],
    user.goal > 0 && [
      row('Goal', `${goalProgress(net, user.goal)}% of ${peso(user.goal)}`),
      el('progress', { max: 100, value: goalProgress(net, user.goal) }),
    ],
    user.driverType === 'owner' && net > MAINTENANCE_SAVING &&
      el('p', { className: 'muted' }, `Tip: set aside ${peso(MAINTENANCE_SAVING)} for maintenance.`),
  );
};

const entryForms = ({ onFare, onExpense }) => [
  el('h2', {}, 'Add fare'),
  el('div', { className: 'grid' },
    QUICK_FARES.map((amount) => el('button', { onclick: () => onFare({ amount }) }, `₱${amount}`))),
  el('form', { className: 'inline', noValidate: true, onsubmit: onSubmit(onFare) },
    el('input', { name: 'amount', type: 'number', inputMode: 'decimal', placeholder: 'Other amount', ariaLabel: 'Other fare amount' }),
    el('button', {}, 'Add fare')),
  el('h2', {}, 'Add expense'),
  el('form', { className: 'card', noValidate: true, onsubmit: onSubmit(onExpense) },
    field('Type', select('category', CATEGORIES.map((c) => [c, capital(c)]))),
    field('Amount', el('input', { name: 'amount', type: 'number', inputMode: 'decimal' })),
    el('button', {}, 'Add expense')),
];

const entryList = (day, onRemove) =>
  el('section', { className: 'card' },
    day.entries.length === 0 && el('p', { className: 'muted' }, 'Nothing added yet.'),
    [...day.entries].reverse().map((entry) =>
      el('div', { className: 'row' },
        el('span', {}, entry.type === 'fare' ? 'Fare' : capital(entry.category)),
        el('strong', {}, `${entry.type === 'fare' ? '+' : '−'}${peso(entry.amount)}`),
        !day.closed && el('button', { className: 'link', onclick: () => onRemove(entry) }, 'Remove'),
      )));

export const dayView = (props) => {
  const { user, day, date, today, onDate, onRemove, onToggleClosed, onDeleteDay } = props;
  if (!day) return [datePicker(date, today, onDate), startCard(props)];
  const last = day.entries.at(-1);
  return [
    datePicker(date, today, onDate),
    totalsCard(user, day),
    day.closed ? el('p', { className: 'muted' }, 'This day is closed.') : entryForms(props),
    el('h2', {}, 'Entries'),
    !day.closed && el('button', { className: 'secondary wide', disabled: !last, onclick: () => onRemove(last) }, 'Undo last'),
    entryList(day, onRemove),
    el('button', { className: 'wide', onclick: onToggleClosed }, day.closed ? 'Reopen day' : 'End day'),
    el('button', { className: 'danger wide', onclick: onDeleteDay }, 'Delete day'),
  ];
};
