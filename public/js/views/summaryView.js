import { el, row } from './dom.js';
import { peso, longDate } from '../lib/format.js';
import { computeNet } from '../lib/calc.js';
import { toISODate } from '../lib/date.js';

const dailyTrend = (days, range) => {
  const netByDate = new Map(days.map((day) => [day.date, computeNet(day)]));
  const date = new Date(`${range.from}T00:00:00`);
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return weekdays.map((label) => {
    const isoDate = toISODate(date);
    date.setDate(date.getDate() + 1);
    return { label, value: netByDate.get(isoDate) ?? 0 };
  });
};

const monthlyTrend = (days, range) => {
  const [year, month] = range.from.split('-').map(Number);
  const firstDayOffset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const dayCount = new Date(year, month, 0).getDate();
  const weekCount = Math.ceil((firstDayOffset + dayCount) / 7);
  const values = Array(weekCount).fill(0);
  days.forEach((day) => {
    const dayOfMonth = Number(day.date.slice(8, 10));
    const week = Math.floor((firstDayOffset + dayOfMonth - 1) / 7);
    values[week] += computeNet(day);
  });
  return values.map((value, index) => ({ label: `Week ${index + 1}`, value }));
};

const trendChart = (points, title) => {
  const width = 320;
  const height = 100;
  const padding = 8;
  const values = points.map((point) => point.value);
  let minimum = Math.min(0, ...values);
  let maximum = Math.max(0, ...values);
  if (minimum === maximum) {
    minimum = -1;
    maximum = 1;
  }
  const axisValues = [maximum, (maximum + minimum) / 2, minimum];
  const x = (index) => ((index + 0.5) * width) / points.length;
  const y = (value) => padding + ((maximum - value) / (maximum - minimum)) * (height - padding * 2);
  const valuesPath = points.map((point, index) => `${x(index)},${y(point.value)}`).join(' ');
  const axis = el('div', { className: 'summary-chart-y-axis' },
    axisValues.map((value) => el('span', {}, peso(value))));
  const labels = el('div', { className: 'summary-chart-labels' },
    points.map((point) => el('span', {}, point.label)));
  labels.style.gridTemplateColumns = `repeat(${points.length}, minmax(0, 1fr))`;

  return el('div', { className: 'summary-chart' },
    el('h3', {}, title),
    el('div', { className: 'summary-chart-plot' },
      axis,
      el('svg', {
        viewBox: `0 0 ${width} ${height}`,
        role: 'img',
        ariaLabel: title,
        preserveAspectRatio: 'none',
      },
        axisValues.map((value) => el('line', {
          className: 'summary-chart-gridline',
          x1: padding, y1: y(value),
          x2: width - padding, y2: y(value),
        })),
        el('line', {
          className: 'summary-chart-zero',
          x1: padding, y1: y(0), x2: width - padding, y2: y(0),
        }),
        el('polyline', { className: 'summary-chart-line', points: valuesPath }),
        points.map((point, index) => el('circle', {
          className: 'summary-chart-point',
          cx: x(index), cy: y(point.value), r: 3,
        })))),
    el('div', { className: 'summary-chart-label-row' },
      el('span', { className: 'summary-chart-axis-spacer', 'aria-hidden': 'true' }),
      labels));
};

const metric = (label, value, tone = '') =>
  el('div', { className: `summary-metric ${tone}` },
    el('span', {}, label),
    el('strong', {}, value));

const card = (title, s, user, points) =>
  el('section', { className: 'card' },
    el('h2', {}, title),
    el('p', { className: `total ${s.net < 0 ? 'negative' : ''}` }, peso(s.net)),
    el('div', { className: `summary-metrics${user.driverType === 'renter' ? '' : ' two-column'}` },
      metric('Fares', peso(s.fares), 'positive'),
      metric('Expenses', peso(s.expenses), 'expense'),
      user.driverType === 'renter' && metric('Boundary', peso(s.boundary))),
    trendChart(points, 'Take-home trend'),
    el('div', { className: 'summary-secondary-stats' },
      el('div', { className: 'summary-secondary-stat' },
        el('span', {}, 'Days worked'),
        el('strong', {}, s.daysWorked)),
      el('div', { className: 'summary-secondary-stat' },
        el('span', {}, 'Average per day'),
        el('strong', {}, peso(s.averageNet)))),
    row('Fuel share of expenses', `${s.fuelShare}%`),
    el('div', { className: 'summary-best-day' },
      el('span', {}, 'Best day:'),
      el('strong', {}, s.bestDay ? `${longDate(s.bestDay.date)}: ${peso(s.bestDay.net)}` : 'None yet')),
  );

export const summaryView = ({ week, month, user, weekDays, monthDays, weekRange, monthRange }) => [
  card('This week', week, user, dailyTrend(weekDays, weekRange)),
  card('This month', month, user, monthlyTrend(monthDays, monthRange)),
];
