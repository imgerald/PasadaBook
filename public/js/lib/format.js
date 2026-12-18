const pesoFormat = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' });
const dateFormat = new Intl.DateTimeFormat('en-PH', {
  weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
});

export const peso = (amount) => pesoFormat.format(amount);
export const longDate = (isoDate) => dateFormat.format(new Date(`${isoDate}T00:00:00`));
export const formatName = (name) => {
  const text = String(name ?? '').trim();
  return text ? text[0].toUpperCase() + text.slice(1) : '';
};
