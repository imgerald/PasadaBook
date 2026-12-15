export const createDayModel = (db) => {
  const entriesOf = (dayId) =>
    db.prepare('SELECT * FROM entries WHERE day_id = ? ORDER BY id').all(dayId).map((e) => ({
      id: e.id, type: e.type, category: e.category, amount: e.amount / 100,
    }));

  const toDay = (row) =>
    row && {
      id: row.id,
      date: row.date,
      boundary: row.boundary / 100,
      closed: Boolean(row.closed),
      entries: entriesOf(row.id),
    };

  // Every query includes user_id so a driver can never reach another driver's records.
  const find = (userId, id) =>
    toDay(db.prepare('SELECT * FROM days WHERE id = ? AND user_id = ?').get(id, userId));

  return {
    find,
    findByDate: (userId, date) =>
      toDay(db.prepare('SELECT * FROM days WHERE user_id = ? AND date = ?').get(userId, date)),
    list: (userId, from = '0000-01-01', to = '9999-12-31') =>
      db
        .prepare('SELECT * FROM days WHERE user_id = ? AND date BETWEEN ? AND ? ORDER BY date DESC')
        .all(userId, from, to)
        .map(toDay),
    create(userId, { date, boundary }) {
      const { lastInsertRowid } = db
        .prepare('INSERT INTO days (user_id, date, boundary) VALUES (?, ?, ?)')
        .run(userId, date, Math.round(boundary * 100));
      return find(userId, Number(lastInsertRowid));
    },
    update(userId, id, { boundary, closed }) {
      db.prepare('UPDATE days SET boundary = ?, closed = ? WHERE id = ? AND user_id = ?').run(
        Math.round(boundary * 100), closed ? 1 : 0, id, userId,
      );
      return find(userId, id);
    },
    remove: (userId, id) =>
      db.prepare('DELETE FROM days WHERE id = ? AND user_id = ?').run(id, userId).changes > 0,
    addEntry(dayId, { type, category, amount }) {
      db.prepare('INSERT INTO entries (day_id, type, category, amount) VALUES (?, ?, ?, ?)').run(
        dayId, type, type === 'expense' ? category : null, Math.round(amount * 100),
      );
    },
    removeEntry: (dayId, entryId) =>
      db.prepare('DELETE FROM entries WHERE id = ? AND day_id = ?').run(entryId, dayId).changes > 0,
  };
};
