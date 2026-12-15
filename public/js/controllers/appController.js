// Navigation.
import { api } from '../models/api.js';
import { createDayController } from './dayController.js';
import { createPageController } from './pageController.js';
import { notify } from './ui.js';

export const startApp = async () => {
  let user = await api.me();
  let busy = false;
  const getUser = () => user;
  const setUser = (value) => { user = value; };

  // Runs one action at a time (blocks double taps) and shows any error.
  const run = async (action) => {
    if (busy) return;
    busy = true;
    try {
      notify('');
      await action();
    } catch (error) {
      notify(error.message);
    } finally {
      busy = false;
    }
  };

  const openDay = (date) => {
    days.select(date);
    location.hash = 'today';
  };

  const days = createDayController({ getUser, run });
  const pages = createPageController({ getUser, setUser, run, openDay });
  const routes = { today: days.show, history: pages.history, summary: pages.summary, settings: pages.settings };

  const route = async () => {
    const name = location.hash.slice(1) in routes ? location.hash.slice(1) : 'today';
    document.querySelectorAll('#nav a').forEach((a) =>
      a.hash === `#${name}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    await routes[name]();
  };

  window.addEventListener('hashchange', () => {
    notify('');
    route().catch((error) => notify(error.message));
  });
  await route();
};
