import { api } from '../models/api.js';
import { dayView } from '../views/dayView.js';
import { entriesView } from '../views/entriesView.js';
import { toISODate } from '../lib/date.js';
import { amountError, dateError, entryError } from '../lib/validate.js';
import { peso } from '../lib/format.js';
import { render, notify, showToast } from './ui.js';

export const createDayController = ({ getUser, run }) => {
  let selected = null; // null means "today"
  let day = null;
  let entriesFilter = 'all';

  const date = () => selected ?? toISODate();

  const draw = () =>
    render(dayView({
      user: getUser(), day, date: date(), today: toISODate(),
      onDate, onStart, onFare, onQuickFare, onExpense, onRemove, onToggleClosed, onDeleteDay,
    }));

  const drawEntries = () =>
    render(entriesView({
      day,
      filter: entriesFilter,
      onFilter: (filter) => { entriesFilter = filter; drawEntries(); },
      onRemove,
    }));

  const drawActive = () => (location.hash === '#entries' ? drawEntries() : draw());

  const show = async () => {
    day = await api.dayByDate(date());
    draw();
  };

  const showEntries = async () => {
    day = await api.dayByDate(date());
    entriesFilter = 'all';
    drawEntries();
  };

  const change = (action) =>
    run(async () => {
      day = await action();
      drawActive();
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
  const onQuickFare = ({ amount }) => {
    const entry = { type: 'fare', amount };
    const error = entryError(entry);
    if (error) return notify(error);
    const dayId = day.id;
    const previousIds = new Set(day.entries.map((item) => item.id));
    run(async () => {
      const updated = await api.addEntry(dayId, entry);
      const added = updated.entries.find((item) => !previousIds.has(item.id));
      day = updated;
      drawActive();
      if (!added) {
        notify('Fare was added, but Undo is unavailable.');
        return;
      }
      showToast(`+${peso(amount)} added`, () =>
        run(async () => {
          const undone = await api.deleteEntry(dayId, added.id);
          if (day?.id === dayId) {
            day = undone;
            draw();
          }
        }));
    });
  };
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
    showEntries,
    select: (value) => { selected = value === toISODate() ? null : value; },
  };
};
