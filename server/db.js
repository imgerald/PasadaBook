import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

// Money columns are whole centavos.
export const openDatabase = (file) => {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id            INTEGER PRIMARY KEY,
      username      TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      driver_type   TEXT NOT NULL CHECK (driver_type IN ('renter','owner')),
      boundary      INTEGER NOT NULL DEFAULT 0,
      goal          INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS days (
      id       INTEGER PRIMARY KEY,
      user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      date     TEXT NOT NULL,
      boundary INTEGER NOT NULL DEFAULT 0,
      closed   INTEGER NOT NULL DEFAULT 0,
      UNIQUE (user_id, date)
    );
    CREATE TABLE IF NOT EXISTS entries (
      id       INTEGER PRIMARY KEY,
      day_id   INTEGER NOT NULL REFERENCES days(id) ON DELETE CASCADE,
      type     TEXT NOT NULL CHECK (type IN ('fare','expense')),
      category TEXT,
      amount   INTEGER NOT NULL CHECK (amount > 0)
    );
  `);
  return db;
};
