import { settingsError } from '../../public/js/lib/validate.js';

export const createAuthController = (users) => {
  return {
    me: (req, res) => res.json(req.user),
    updateSettings(req, res) {
      const error = settingsError(req.body);
      if (error) return res.status(400).json({ error });
      const { driverType, boundary, goal } = req.body;
      res.json(
        users.updateSettings(req.user.id, {
          driverType,
          boundary: driverType === 'owner' ? 0 : Number(boundary),
          goal: Number(goal),
        }),
      );
    },
  };
};
