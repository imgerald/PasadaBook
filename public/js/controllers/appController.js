// Login state and navigation.
import { api } from '../models/api.js';
import { authView } from '../views/authView.js';
import { registerError } from '../lib/validate.js';
import { createDayController } from './dayController.js';
import { createPageController } from './pageController.js';
import { render, notify } from './ui.js';

const nav = document.querySelector('#nav');
const accountMenu = document.querySelector('#account-menu');
const accountToggle = document.querySelector('#account-toggle');
const accountPanel = document.querySelector('#account-menu-panel');
const accountName = document.querySelector('#account-name');
const logout = document.querySelector('#logout');

export const startApp = () => {
  let user = null;
  let busy = false;
  const getUser = () => user;

  const setUser = (value) => {
    user = value;
    nav.hidden = !user;
    accountMenu.hidden = !user;
    accountPanel.hidden = true;
    accountToggle.setAttribute('aria-expanded', 'false');
    accountName.textContent = user?.username ?? 'Account';
  };

  accountToggle.addEventListener('click', () => {
    const open = accountPanel.hidden;
    accountPanel.hidden = !open;
    accountToggle.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', (event) => {
    if (!accountMenu.contains(event.target)) {
      accountPanel.hidden = true;
      accountToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      accountPanel.hidden = true;
      accountToggle.setAttribute('aria-expanded', 'false');
      accountToggle.focus();
    }
  });

  const showAuth = (mode = 'login') => {
    setUser(null);
    const enter = (action) =>
      run(async () => {
        setUser(await action());
        if (location.hash === '#today') await route();
        else location.hash = 'today';
      });

    render(authView({
      mode,
      onSwitch: () => { notify(''); showAuth(mode === 'login' ? 'register' : 'login'); },
      onLogin: (input) => enter(() => api.login(input)),
      onRegister: (input) => {
        const error = registerError(input);
        if (error) return notify(error);
        enter(() => api.register(input));
      },
    }));
  };

  // Runs one action at a time (blocks double taps) and shows any error.
  const run = async (action) => {
    if (busy) return;
    busy = true;
    try {
      notify('');
      await action();
    } catch (error) {
      if (error.status === 401 && user) showAuth();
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
  const routes = {
    today: days.show,
    entries: days.showEntries,
    history: pages.history,
    summary: pages.summary,
    settings: pages.settings,
  };

  const route = async () => {
    const name = location.hash.slice(1) in routes ? location.hash.slice(1) : 'today';
    nav.querySelectorAll('a').forEach((a) =>
      a.hash === `#${name}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    await routes[name]();
  };

  // Navigation must not be dropped while another action is still running.
  window.addEventListener('hashchange', () => {
    if (!user) return;
    notify('');
    setTimeout(() => route().catch((error) => notify(error.message)));
  });

  logout.addEventListener('click', () =>
    run(async () => {
      await api.logout();
      days.select(null);
      showAuth();
    }));

  api.me()
    .then((me) => { setUser(me); return route(); })
    .catch((error) => {
      showAuth();
      if (error.status !== 401) notify(error.message);
    });
};
