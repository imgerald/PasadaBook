import { showToday } from './screens/today.js';
import { showHistory } from './screens/history.js';
import { showSummary } from './screens/summary.js';

const view = document.querySelector('#view');
const links = document.querySelectorAll('#nav a');
const screens = { today: showToday, history: showHistory, summary: showSummary };

const route = () => {
  const name = location.hash.slice(1) in screens ? location.hash.slice(1) : 'today';
  links.forEach((a) =>
    a.hash === `#${name}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  screens[name](view);
};

window.addEventListener('hashchange', route);
route();
