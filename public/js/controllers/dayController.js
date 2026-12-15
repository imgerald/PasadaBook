import { api } from '../models/api.js';
import { dayView } from '../views/dayView.js';
import { toISODate } from '../lib/date.js';
import { amountError, dateError, entryError } from '../lib/validate.js';
import { render, notify } from './ui.js';

export const createDayController = ({ getUser, run }) => {
  let selected = null; // null means "today"
  let day = null;

  const date = () => selected ?? toISODate();

  const draw = () =>
    render(dayView({
      user: getUser(), day, date: date(), today: toISODate(),
      onDate, onStart, onFare, onExpense, onRemove, onToggleClosed, onDeleteDay,
    }));

  const show = async () => {
    day = await api.dayByDate(date());
    draw();
  };

  const change = (action) =>
    run(async () => {
      day = await action();
      draw();
    });

  const addEntry = (entry) => {
    const error = entryError(entry);
    if (error) return notify(error);
    change(() => api.addEntry(day.id, entry));
  };

  const onDate = (value) => {
    const error = dateError(value);
    if (error) return notify(error);
    selected = value === toISODate() ? null : value;
    run(show);
  };

  const onStart = ({ boundary }) => {
    const error = boundary === undefined ? '' : amountError(boundary, { allowZero: true });
    if (error) return notify(error);
    change(() => api.createDay({ date: date(), boundary }));
  };

  const onFare = ({ amount }) => addEntry({ type: 'fare', amount });
  const onExpense = ({ category, amount }) => addEntry({ type: 'expense', category, amount });
  const onRemove = (entry) => change(() => api.deleteEntry(day.id, entry.id));
  const onToggleClosed = () => change(() => api.updateDay(day.id, { closed: !day.closed }));
  const onDeleteDay = () => {
    if (!confirm('Delete this day and all its entries?')) return;
    change(async () => {
      await api.deleteDay(day.id);
      return null;
    });
  };

  return {
    show,
    select: (value) => { selected = value === toISODate() ? null : value; },
  };
};
