// Each function returns an error message, or '' when the value is valid.
// The browser uses them for quick feedback; the server uses them to enforce the rules.
import { isRealDate, toISODate } from './date.js';

export const CATEGORIES = ['fuel', 'food', 'repair', 'other'];
export const DRIVER_TYPES = ['renter', 'owner'];
const MAX_AMOUNT = 100000;

export const amountError = (value, { allowZero = false } = {}) => {
  if (value === '' || value === null || value === undefined) return 'Enter an amount.';
  const n = Number(value);
  if (!Number.isFinite(n)) return 'Amount must be a number.';
  if (n < 0 || (!allowZero && n === 0)) return 'Amount must be more than zero.';
  if (n > MAX_AMOUNT) return 'Amount is too large.';
  if (Math.abs(n * 100 - Math.round(n * 100)) > 1e-6) return 'Use at most 2 decimal places.';
  return '';
};

export const dateError = (value, today = toISODate()) => {
  if (!isRealDate(value)) return 'Choose a valid date.';
  if (value > today) return 'Date cannot be in the future.';
  return '';
};

export const usernameError = (username) =>
  !/^[A-Za-z0-9_]{3,20}$/.test(username ?? '') ? 'Username: 3-20 letters, numbers or _.' : '';

export const entryError = ({ type, category, amount } = {}) => {
  if (type !== 'fare' && type !== 'expense') return 'Unknown entry type.';
  if (type === 'expense' && !CATEGORIES.includes(category)) return 'Choose an expense type.';
  return amountError(amount);
};

export const registerError = ({ username, password, driverType } = {}) => {
  const usernameErrorMessage = usernameError(username);
  if (usernameErrorMessage) return usernameErrorMessage;
  if (typeof password !== 'string' || password.length < 8 || password.length > 72)
    return 'Password must be 8 to 72 characters.';
  if (!DRIVER_TYPES.includes(driverType)) return 'Choose renter or owner.';
  return '';
};

export const settingsError = ({ username, driverType, boundary, goal } = {}) => {
  const usernameErrorMessage = usernameError(username);
  if (usernameErrorMessage) return usernameErrorMessage;
  if (!DRIVER_TYPES.includes(driverType)) return 'Choose renter or owner.';
  return amountError(boundary, { allowZero: true }) || amountError(goal, { allowZero: true });
};
