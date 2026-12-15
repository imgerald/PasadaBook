// History, Summary and Settings screens.
import { api } from '../models/api.js';
import { historyView } from '../views/historyView.js';
import { summaryView } from '../views/summaryView.js';
import { settingsView } from '../views/settingsView.js';
import { weekRange, monthRange } from '../lib/date.js';
import { settingsError } from '../lib/validate.js';
import { render, notify } from './ui.js';

export const createPageController = ({ getUser, setUser, run, openDay }) => {
  const history = async (range = {}) => {
    const days = await api.days(range);
    render(historyView({
      days, range, onOpen: openDay,
      onFilter: (input) => {
        if (input.from && input.to && input.from > input.to)
          return notify('"From" must be before "To".');
        // Drop blank fields so the server uses its defaults.
        const filled = Object.fromEntries(Object.entries(input).filter(([, v]) => v));
        run(() => history(filled));
      },
    }));
  };

  const summary = async () => {
    const [week, month] = await Promise.all([api.summary(weekRange()), api.summary(monthRange())]);
    render(summaryView({ week, month, user: getUser() }));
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
