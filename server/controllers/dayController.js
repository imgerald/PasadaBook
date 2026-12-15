import { amountError, dateError, entryError } from '../../public/js/lib/validate.js';
import { isRealDate, toISODate } from '../../public/js/lib/date.js';
import { summarize } from '../../public/js/lib/calc.js';

export const createDayController = (days) => {
  const bad = (res, error, status = 400) => res.status(status).json({ error });

  // Reads ?from=&to= and returns null when either one is not a real date.
  const range = ({ from = '0000-01-01', to = '9999-12-31' }) => {
    const ok = (v) => v === '0000-01-01' || v === '9999-12-31' || isRealDate(v);
    return ok(from) && ok(to) ? [from, to] : null;
  };

  const loadDay = (req, res, next) => {
    req.day = days.find(req.user.id, Number(req.params.id));
    if (!req.day) return bad(res, 'Day not found.', 404);
    next();
  };

  return {
    loadDay,
    list(req, res) {
      const dates = range(req.query);
      if (!dates) return bad(res, 'Invalid date range.');
      res.json(days.list(req.user.id, ...dates));
    },
    byDate(req, res) {
      if (!isRealDate(req.params.date)) return bad(res, 'Invalid date.');
      res.json(days.findByDate(req.user.id, req.params.date) ?? null);
    },
    create(req, res) {
      const { date } = req.body;
      const boundary = req.user.driverType === 'owner' ? 0 : (req.body.boundary ?? req.user.boundary);
      const error = dateError(date, toISODate()) || amountError(boundary, { allowZero: true });
      if (error) return bad(res, error);
      if (days.findByDate(req.user.id, date)) return bad(res, 'That day already has a record.', 409);
      res.status(201).json(days.create(req.user.id, { date, boundary: Number(boundary) }));
    },
    update(req, res) {
      const { boundary = req.day.boundary, closed = req.day.closed } = req.body;
      const error = amountError(boundary, { allowZero: true });
      if (error) return bad(res, error);
      if (typeof closed !== 'boolean') return bad(res, 'closed must be true or false.');
      res.json(days.update(req.user.id, req.day.id, { boundary: Number(boundary), closed }));
    },
    remove(req, res) {
      days.remove(req.user.id, req.day.id);
      res.status(204).end();
    },
    addEntry(req, res) {
      if (req.day.closed) return bad(res, 'This day is closed. Reopen it first.', 409);
      const error = entryError(req.body);
      if (error) return bad(res, error);
      days.addEntry(req.day.id, { ...req.body, amount: Number(req.body.amount) });
      res.status(201).json(days.find(req.user.id, req.day.id));
    },
    removeEntry(req, res) {
      if (req.day.closed) return bad(res, 'This day is closed. Reopen it first.', 409);
      if (!days.removeEntry(req.day.id, Number(req.params.entryId)))
        return bad(res, 'Entry not found.', 404);
      res.json(days.find(req.user.id, req.day.id));
    },
    summary(req, res) {
      const dates = range(req.query);
      if (!dates) return bad(res, 'Invalid date range.');
      res.json(summarize(days.list(req.user.id, ...dates)));
    },
  };
};
