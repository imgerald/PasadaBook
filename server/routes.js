import { Router } from 'express';

export const createRoutes = ({ users, auth, day }) => {
  const router = Router();

  const requireLogin = (req, res, next) => {
    req.user = req.session.userId && users.findById(req.session.userId);
    if (!req.user) return res.status(401).json({ error: 'Please log in.' });
    next();
  };

  // Express 4 does not catch errors from async handlers on its own.
  const wrap = (handler) => (req, res, next) => handler(req, res, next).catch(next);

  router.post('/register', wrap(auth.register));
  router.post('/login', wrap(auth.login));
  router.post('/logout', auth.logout);

  router.use(requireLogin);
  router.get('/me', auth.me);
  router.put('/settings', auth.updateSettings);
  router.get('/summary', day.summary);
  router.get('/days', day.list);
  router.post('/days', day.create);
  router.get('/days/date/:date', day.byDate);
  router.patch('/days/:id', day.loadDay, day.update);
  router.delete('/days/:id', day.loadDay, day.remove);
  router.post('/days/:id/entries', day.loadDay, day.addEntry);
  router.delete('/days/:id/entries/:entryId', day.loadDay, day.removeEntry);

  router.use((req, res) => res.status(404).json({ error: 'Not found.' }));
  return router;
};
