import { el, field, select, onSubmit } from './dom.js';

export const settingsView = ({ user, onSave }) => {
  const heading = el('h2', {}, `Settings for ${user.username}`);
  const boundary = field('Default daily boundary',
    el('input', { name: 'boundary', type: 'number', inputMode: 'decimal', value: user.boundary }));
  const type = select('driverType', [['renter', 'I pay a boundary'], ['owner', 'I own my unit']], user.driverType);
  boundary.hidden = user.driverType === 'owner';
  type.onchange = () => { boundary.hidden = type.value === 'owner'; };

  const form = el('form', { className: 'card', noValidate: true, onsubmit: onSubmit(onSave) },
    field('Username',
      el('input', {
        name: 'username', type: 'text', value: user.username,
        autocomplete: 'username', maxlength: 20,
      })),
    field('How do you have your unit?', type),
    boundary,
    field('Daily take-home goal (0 for none)',
      el('input', { name: 'goal', type: 'number', inputMode: 'decimal', value: user.goal })),
    el('button', {}, 'Save settings'));

  return {
    nodes: [heading, form],
    updateUser: (updatedUser) => {
      heading.textContent = `Settings for ${updatedUser.username}`;
    },
  };
};
