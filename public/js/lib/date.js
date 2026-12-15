// Dates are stored as 'YYYY-MM-DD' text in local time.
const pad = (n) => String(n).padStart(2, '0');

export const toISODate = (date = new Date()) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const isRealDate = (text) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text ?? '')) return false;
  return toISODate(new Date(`${text}T00:00:00`)) === text;
};
