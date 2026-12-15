import { el, field, select, onSubmit } from './dom.js';

export const authView = ({ mode, onLogin, onRegister, onSwitch }) => {
  const isRegister = mode === 'register';
  return [
    el('h2', {}, isRegister ? 'Create account' : 'Log in'),
    el('form', { className: 'card', noValidate: true, onsubmit: onSubmit(isRegister ? onRegister : onLogin) },
      field('Username', el('input', { name: 'username', autocomplete: 'username' })),
      field('Password', el('input', {
        name: 'password', type: 'password',
        autocomplete: isRegister ? 'new-password' : 'current-password',
      })),
      isRegister && field('How do you have your unit?',
        select('driverType', [['renter', 'I pay a boundary'], ['owner', 'I own my unit']])),
      el('button', {}, isRegister ? 'Register' : 'Log in'),
    ),
    el('button', { className: 'link wide', onclick: onSwitch },
      isRegister ? 'I already have an account' : 'New driver? Create an account'),
  ];
};
