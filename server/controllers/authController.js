import bcrypt from 'bcryptjs';
import { registerError, settingsError } from '../../public/js/lib/validate.js';

export const createAuthController = (users) => {
  // A new session ID after login prevents session fixation.
  const signIn = (req, res, next, user, status = 200) =>
    req.session.regenerate((err) => {
      if (err) return next(err);
      req.session.userId = user.id;
      res.status(status).json(user);
    });

  return {
    async register(req, res, next) {
      const error = registerError(req.body);
      if (error) return res.status(400).json({ error });
      const { username, password, driverType } = req.body;
      const passwordHash = await bcrypt.hash(password, 10);
      if (users.findCredentials(username))
        return res.status(409).json({ error: 'That username is taken.' });
      signIn(req, res, next, users.create({ username, passwordHash, driverType }), 201);
    },
    async login(req, res, next) {
      const { username, password } = req.body;
      const found = typeof username === 'string' && users.findCredentials(username);
      const ok = found && (await bcrypt.compare(String(password), found.password_hash));
      if (!ok) return res.status(401).json({ error: 'Wrong username or password.' });
      signIn(req, res, next, users.findById(found.id));
    },
    logout(req, res, next) {
      req.session.destroy((err) => (err ? next(err) : res.status(204).end()));
    },
    me: (req, res) => res.json(req.user),
    updateSettings(req, res) {
      const error = settingsError(req.body);
      if (error) return res.status(400).json({ error });
      const { username, driverType, boundary, goal } = req.body;
      const existing = users.findCredentials(username);
      if (existing && existing.id !== req.user.id)
        return res.status(409).json({ error: 'That username is taken.' });
      res.json(
        users.updateSettings(req.user.id, {
          username,
          driverType,
          boundary: driverType === 'owner' ? 0 : Number(boundary),
          goal: Number(goal),
        }),
      );
    },
  };
};
