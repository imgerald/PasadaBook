import { Router } from 'express';

export const createRoutes = ({ day }) => {
  const router = Router();

  // Temporary: one driver until login is added.
  router.use((req, res, next) => {
    req.user = { id: 1, driverType: 'renter', boundary: 0 };
    next();
  });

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
