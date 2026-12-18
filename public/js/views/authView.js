import { el, field, select, onSubmit } from './dom.js';
import { formatName } from '../lib/format.js';

export const authView = ({ mode, onLogin, onRegister, onSwitch }) => {
  const isRegister = mode === 'register';

  const passwordInput = el('input', {
    name: 'password',
    type: 'password',
    placeholder: '••••••••',
    autocomplete: isRegister ? 'new-password' : 'current-password',
  });

  const eyeBtn = el('button', {
    type: 'button',
    className: 'auth-eye-btn',
    ariaLabel: 'Show password',
    ariaPressed: 'false',
    onclick: () => {
      const showing = passwordInput.type === 'text';
      passwordInput.type = showing ? 'password' : 'text';
      eyeBtn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
      eyeBtn.setAttribute('aria-pressed', String(!showing));
    },
  },
  el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
    el('path', { d: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z' }),
    el('circle', { cx: 12, cy: 12, r: 3 })));

  return el('section', { className: 'auth-wrapper' },
    el('div', { className: 'auth-card' },
      el('div', { className: 'auth-brand' },
        el('span', { className: 'auth-portal-label' }, 'OPERATOR PORTAL'),
        el('div', { className: 'auth-wordmark' },
          el('span', {}, 'PasadaBook')),
        el('h2', { className: 'auth-greeting' },
          isRegister ? 'Create your driver account' : 'Welcome back, Driver!')),
      el('form', { className: 'auth-form', noValidate: true, onsubmit: onSubmit(isRegister ? onRegister : onLogin) },
        field('Username:', el('input', {
          name: 'username',
          placeholder: 'Mark',
          autocomplete: 'username',
          oninput: (e) => {
            if (e.target.value) e.target.value = formatName(e.target.value);
          },
        })),
        el('label', { className: 'auth-field-label' },
          'Password:',
          el('div', { className: 'auth-password-wrap' },
            passwordInput,
            eyeBtn)),
        isRegister && field('How do you have your unit?',
          select('driverType', [['renter', 'I pay a boundary'], ['owner', 'I own my unit']])),
        el('div', { className: 'auth-actions' },
          el('button', { type: 'submit', className: 'auth-btn-primary' },
            isRegister ? 'REGISTER' : 'LOG IN'),
          el('button', { type: 'button', className: 'auth-btn-secondary', onclick: onSwitch },
            isRegister ? 'I ALREADY HAVE AN ACCOUNT' : 'CREATE AN ACCOUNT'))),
      el('div', { className: 'auth-footer' },
        el('p', { className: 'auth-privacy' },
          el('strong', {}, 'Privacy Note: '),
          'Your daily fares, boundaries, and expenses stay private to your PasadaBook account.'))));
};
