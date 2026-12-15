// Dates are stored as 'YYYY-MM-DD' text in local time.
const pad = (n) => String(n).padStart(2, '0');

export const toISODate = (date = new Date()) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const isRealDate = (text) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text ?? '')) return false;
  return toISODate(new Date(`${text}T00:00:00`)) === text;
};

// Week starts on Monday.
export const weekRange = (today = toISODate()) => {
  const start = new Date(`${today}T00:00:00`);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  return { from: toISODate(start), to: toISODate(end) };
};

export const monthRange = (today = toISODate()) => {
  const [year, month] = today.split('-').map(Number);
  return { from: toISODate(new Date(year, month - 1, 1)), to: toISODate(new Date(year, month, 0)) };
};
