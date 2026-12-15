// Model: keeps records in localStorage until the server exists.
import { summarize } from '../lib/calc.js';

const KEY = 'pasadabook';
const blank = () => ({
  user: { username: 'Driver', driverType: 'renter', boundary: 200, goal: 800 },
  days: [],
  nextId: 1,
});
// Start fresh if the saved text is damaged.
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? blank();
  } catch {
    return blank();
  }
};
const write = (data) => localStorage.setItem(KEY, JSON.stringify(data));

// Makes a change, saves it, and returns what the change produced.
const change = (action) => {
  const data = read();
  const result = action(data);
  write(data);
  return result;
};
const findDay = (data, id) => data.days.find((day) => day.id === id);
const inRange = ({ from = '0000-01-01', to = '9999-12-31' } = {}) =>
  read().days
    .filter((day) => day.date >= from && day.date <= to)
    .sort((a, b) => b.date.localeCompare(a.date));

export const api = {
  me: async () => read().user,
  saveSettings: async ({ driverType, boundary, goal }) =>
    change((data) => Object.assign(data.user, {
      driverType,
      boundary: driverType === 'owner' ? 0 : Number(boundary),
      goal: Number(goal),
    })),
  dayByDate: async (date) => read().days.find((day) => day.date === date) ?? null,
  days: async (range) => inRange(range),
  createDay: async ({ date, boundary }) =>
    change((data) => {
      const day = {
        id: data.nextId++, date, closed: false, entries: [],
        boundary: data.user.driverType === 'owner' ? 0 : Number(boundary ?? data.user.boundary),
      };
      data.days.push(day);
      return day;
    }),
  updateDay: async (id, fields) => change((data) => Object.assign(findDay(data, id), fields)),
  deleteDay: async (id) =>
    change((data) => { data.days = data.days.filter((day) => day.id !== id); }),
  addEntry: async (dayId, entry) =>
    change((data) => {
      const day = findDay(data, dayId);
      day.entries.push({ ...entry, id: data.nextId++, amount: Number(entry.amount) });
      return day;
    }),
  deleteEntry: async (dayId, entryId) =>
    change((data) => {
      const day = findDay(data, dayId);
      day.entries = day.entries.filter((entry) => entry.id !== entryId);
      return day;
    }),
  summary: async (range) => summarize(inRange(range)),
};
