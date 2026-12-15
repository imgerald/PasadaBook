// Temporary data: it is lost when the server stops.
export const createDayModel = () => {
  let days = [];
  let nextId = 1;
  const find = (userId, id) => days.find((d) => d.userId === userId && d.id === id);

  return {
    find,
    findByDate: (userId, date) => days.find((d) => d.userId === userId && d.date === date),
    list: (userId, from = '0000-01-01', to = '9999-12-31') =>
      days
        .filter((d) => d.userId === userId && d.date >= from && d.date <= to)
        .sort((a, b) => b.date.localeCompare(a.date)),
    create(userId, { date, boundary }) {
      const day = { id: nextId++, userId, date, boundary, closed: false, entries: [] };
      days.push(day);
      return day;
    },
    update: (userId, id, fields) => Object.assign(find(userId, id), fields),
    remove(userId, id) {
      days = days.filter((d) => !(d.userId === userId && d.id === id));
    },
    addEntry(dayId, { type, category, amount }) {
      days.find((d) => d.id === dayId).entries.push({
        id: nextId++, type, category: type === 'expense' ? category : null, amount,
      });
    },
    removeEntry(dayId, entryId) {
      const day = days.find((d) => d.id === dayId);
      const before = day.entries.length;
      day.entries = day.entries.filter((e) => e.id !== entryId);
      return day.entries.length < before;
    },
  };
};
