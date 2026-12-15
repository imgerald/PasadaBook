import express from 'express';
import { fileURLToPath } from 'node:url';
import { createDayModel } from './models/dayModel.js';
import { createDayController } from './controllers/dayController.js';
import { createRoutes } from './routes.js';

export const createApp = () => {
  const app = express();

  app.use(express.static(fileURLToPath(new URL('../public', import.meta.url))));
  app.use(express.json({ limit: '10kb' }));
  app.use((req, res, next) => {
    req.body ??= {};
    next();
  });
  app.use('/api', createRoutes({ day: createDayController(createDayModel()) }));
  app.use((err, req, res, next) => {
    const status = err.status ?? 500;
    if (status === 500) console.error(err);
    res.status(status).json({ error: status === 500 ? 'Something went wrong.' : 'Invalid request.' });
  });

  return app;
};
