import express from 'express';
import session from 'express-session';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { openDatabase } from './db.js';
import { createUserModel } from './models/userModel.js';
import { createDayModel } from './models/dayModel.js';
import { createAuthController } from './controllers/authController.js';
import { createDayController } from './controllers/dayController.js';
import { createRoutes } from './routes.js';

export const createApp = (databaseFile) => {
  const db = openDatabase(databaseFile);
  const users = createUserModel(db);
  const app = express();

  app.use(express.static(fileURLToPath(new URL('../public', import.meta.url))));
  app.use(express.json({ limit: '10kb' }));
  app.use((req, res, next) => {
    req.body ??= {};
    next();
  });
  // Sessions live in memory, so restarting the server logs everyone out.
  app.use(
    session({
      secret: process.env.SESSION_SECRET ?? randomBytes(32).toString('hex'),
      resave: false,
      saveUninitialized: false,
      cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 12 },
    }),
  );
  app.use(
    '/api',
    createRoutes({
      users,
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
