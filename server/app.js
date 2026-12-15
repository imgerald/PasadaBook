import express from 'express';
import { fileURLToPath } from 'node:url';
import { openDatabase } from './db.js';
import { createUserModel } from './models/userModel.js';
import { createDayModel } from './models/dayModel.js';
import { createAuthController } from './controllers/authController.js';
import { createDayController } from './controllers/dayController.js';
import { createRoutes } from './routes.js';

export const createApp = (databaseFile) => {
  const db = openDatabase(databaseFile);
  const app = express();

  app.use(express.static(fileURLToPath(new URL('../public', import.meta.url))));
  app.use(express.json({ limit: '10kb' }));
  app.use((req, res, next) => {
    req.body ??= {};
    next();
  });
  const users = createUserModel(db);
  // Temporary driver until login is added.
  const driver = users.findById(1)
    ?? users.create({ username: 'Driver', passwordHash: '-', driverType: 'renter' });
  app.use(
    '/api',
    createRoutes({
      user: () => users.findById(driver.id),
      auth: createAuthController(users),
      day: createDayController(createDayModel(db)),
    }),
  );
  app.use((err, req, res, next) => {
    const status = err.status ?? 500;
    if (status === 500) console.error(err);
    res.status(status).json({ error: status === 500 ? 'Something went wrong.' : 'Invalid request.' });
  });

  return app;
};
