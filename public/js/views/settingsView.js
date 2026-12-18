import { el, field, select, onSubmit } from './dom.js';
import { peso, formatName } from '../lib/format.js';

export const settingsView = ({ user, onSave }) => {
  const displayName = formatName(user.username);
  const heading = el('div', { className: 'settings-page-header' },
    el('h2', { className: 'page-title' }, 'Settings'));
  const subtitle = el('p', { className: 'page-subtitle' }, `Settings for ${displayName}`);
  heading.append(subtitle);

  const boundary = field('Default daily boundary',
    el('input', { name: 'boundary', type: 'number', inputMode: 'decimal', value: user.boundary }));
  const type = select('driverType', [['renter', 'I pay a boundary'], ['owner', 'I own my unit']], user.driverType);
  boundary.hidden = user.driverType === 'owner';
  type.onchange = () => { boundary.hidden = type.value === 'owner'; };

  const overviewName = el('strong', {}, displayName);
  const overviewDisplay = el('strong', {}, displayName);
  const overviewOwnership = el('strong', {}, user.driverType === 'owner' ? 'Owned Unit' : 'Boundary / Renter');
  const overviewGoal = el('strong', {}, peso(user.goal || 0));

  const form = el('form', { className: 'settings-form', noValidate: true, onsubmit: onSubmit(onSave) },
    el('section', { className: 'card settings-card' },
      el('div', { className: 'settings-card-head' },
        el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
          el('circle', { cx: 12, cy: 8, r: 3.5 }),
          el('path', { d: 'M4.5 20c.7-4 3.2-6 7.5-6s6.8 2 7.5 6' })),
        el('h3', { className: 'card-title' }, 'Driver Profile')),
      field('Username',
        el('input', {
          name: 'username', type: 'text', value: displayName,
          autocomplete: 'username', maxlength: 20,
          oninput: (e) => {
            if (e.target.value) e.target.value = formatName(e.target.value);
          },
        })),
      el('p', { className: 'settings-helper' }, 'Your driver display name')),

    el('section', { className: 'card settings-card' },
      el('div', { className: 'settings-card-head' },
        el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
          el('rect', { x: 3, y: 10, width: 13, height: 8, rx: 2 }),
          el('circle', { cx: 7, cy: 19, r: 2 }),
          el('circle', { cx: 16, cy: 19, r: 2 }),
          el('path', { d: 'M16 13h3l2 3v2h-5' })),
        el('h3', { className: 'card-title' }, 'Unit & Vehicle Settings')),
      field('How do you have your unit?', type),
      boundary,
      el('p', { className: 'settings-helper' }, 'Select whether you own your vehicle or rent/boundary')),

    el('section', { className: 'card settings-card' },
      el('div', { className: 'settings-card-head' },
        el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
          el('circle', { cx: 12, cy: 12, r: 9 }),
          el('circle', { cx: 12, cy: 12, r: 5 }),
          el('circle', { cx: 12, cy: 12, r: 1.5 })),
        el('h3', { className: 'card-title' }, 'Earnings & Goals')),
      el('label', {},
        'Daily take-home goal (0 for none)',
        el('div', { className: 'settings-peso-field' },
          el('span', { 'aria-hidden': 'true' }, '₱'),
          el('input', { name: 'goal', type: 'number', inputMode: 'decimal', value: user.goal }))),
      el('p', { className: 'settings-helper' }, 'Target income per shift to track goal progress')),

    el('div', { className: 'settings-actions' },
      el('button', { type: 'submit', className: 'settings-save-btn' }, 'Save settings'),
      el('span', { className: 'settings-updated' }, 'Last updated: Today')));

  const overview = el('aside', { className: 'settings-overview' },
    el('section', { className: 'card settings-overview-card' },
      el('h3', { className: 'card-title' }, 'Configuration Overview'),
      el('div', { className: 'settings-overview-profile' },
        el('div', { className: 'settings-overview-avatar', 'aria-hidden': 'true' },
          el('svg', { viewBox: '0 0 24 24' },
            el('circle', { cx: 12, cy: 8, r: 3.5 }),
            el('path', { d: 'M4.5 20c.7-4 3.2-6 7.5-6s6.8 2 7.5 6' }))),
        el('div', { className: 'settings-overview-identity' },
          overviewName,
          el('span', {}, 'Tricycle Operator'))),
      el('div', { className: 'settings-overview-rows' },
        el('div', { className: 'settings-overview-row' },
          el('span', {}, 'Display Name:'),
          overviewDisplay),
        el('div', { className: 'settings-overview-row' },
          el('span', {}, 'Unit Ownership:'),
          overviewOwnership),
        el('div', { className: 'settings-overview-row' },
          el('span', {}, 'Daily Goal:'),
          overviewGoal),
        el('div', { className: 'settings-overview-row' },
          el('span', {}, 'Status:'),
          el('strong', { className: 'settings-status-active' }, 'Active • On Duty'))),
      el('p', { className: 'settings-overview-note' },
        'Changes made here apply to your daily dashboard tracking and goals.')));

  const layout = el('div', { className: 'settings-layout' }, form, overview);

  return {
    nodes: [heading, layout],
    updateUser: (updatedUser) => {
      const nextName = formatName(updatedUser.username);
      subtitle.textContent = `Settings for ${nextName}`;
      overviewName.textContent = nextName;
      overviewDisplay.textContent = nextName;
      overviewOwnership.textContent = updatedUser.driverType === 'owner' ? 'Owned Unit' : 'Boundary / Renter';
      overviewGoal.textContent = peso(updatedUser.goal || 0);
    },
  };
};
