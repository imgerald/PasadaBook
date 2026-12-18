const toUser = (row) =>
  row && {
    id: row.id,
    username: row.username,
    driverType: row.driver_type,
    boundary: row.boundary / 100,
    goal: row.goal / 100,
  };

export const createUserModel = (db) => {
  const findById = (id) => toUser(db.prepare('SELECT * FROM users WHERE id = ?').get(id));

  return {
    findById,
    findCredentials: (username) =>
      db.prepare('SELECT id, password_hash FROM users WHERE username = ?').get(username),
    create({ username, passwordHash, driverType }) {
      const { lastInsertRowid } = db
        .prepare('INSERT INTO users (username, password_hash, driver_type) VALUES (?, ?, ?)')
        .run(username, passwordHash, driverType);
      return findById(Number(lastInsertRowid));
    },
    updateSettings(id, { username, driverType, boundary, goal }) {
      db.prepare('UPDATE users SET username = ?, driver_type = ?, boundary = ?, goal = ? WHERE id = ?').run(
        username, driverType, Math.round(boundary * 100), Math.round(goal * 100), id,
      );
      return findById(id);
    },
  };
};
