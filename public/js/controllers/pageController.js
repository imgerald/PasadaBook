// History, Summary and Settings screens.
import { api } from '../models/api.js';
import { historyView } from '../views/historyView.js';
import { summaryView } from '../views/summaryView.js';
import { settingsView } from '../views/settingsView.js';
import { weekRange, monthRange } from '../lib/date.js';
import { settingsError } from '../lib/validate.js';
import { render, notify } from './ui.js';

export const createPageController = ({ getUser, setUser, run, openDay }) => {
  const history = async (range = weekRange(), preset = 'week') => {
    const days = await api.days(range);
    render(historyView({
      days, range, preset, onOpen: openDay,
      onPreset: (value) => {
        const nextRange = value === 'week' ? weekRange() : value === 'month' ? monthRange() : range;
        run(() => history(nextRange, value));
      },
      onFilter: (input) => {
        if (input.from && input.to && input.from > input.to)
          return notify('"From" must be before "To".');
        // Drop blank fields so the server uses its defaults.
        const filled = Object.fromEntries(Object.entries(input).filter(([, v]) => v));
        run(() => history(filled, 'custom'));
      },
    }));
  };

  const summary = async () => {
    const currentWeek = weekRange();
    const currentMonth = monthRange();
    const [week, month, weekDays, monthDays] = await Promise.all([
      api.summary(currentWeek),
      api.summary(currentMonth),
      api.days(currentWeek),
      api.days(currentMonth),
    ]);
    render(summaryView({
      week, month, weekDays, monthDays,
      weekRange: currentWeek, monthRange: currentMonth,
      user: getUser(),
    }));
  };

  const settings = async () => {
    render(settingsView({
      user: getUser(),
      onSave: (input) => {
        const error = settingsError(input);
        if (error) return notify(error);
        run(async () => {
          setUser(await api.saveSettings(input));
          await settings();
          notify('Settings saved.', 'success');
        });
      },
    }));
  };

  return { history: () => history(), summary, settings };
};
