import { el, row } from './dom.js';
import { peso, longDate } from '../lib/format.js';

const card = (title, s, user) =>
  el('section', { className: 'card' },
    el('h2', {}, title),
    el('p', { className: `total ${s.net < 0 ? 'negative' : ''}` }, peso(s.net)),
    row('Days worked', s.daysWorked),
    row('Fares', peso(s.fares)),
    row('Expenses', peso(s.expenses)),
    user.driverType === 'renter' && row('Boundary', peso(s.boundary)),
    row('Average per day', peso(s.averageNet)),
    row('Fuel share of expenses', `${s.fuelShare}%`),
    row('Best day', s.bestDay ? `${longDate(s.bestDay.date)}: ${peso(s.bestDay.net)}` : 'None yet'),
  );

export const summaryView = ({ week, month, user }) => [
  card('This week', week, user),
  card('This month', month, user),
];
