// Temporary single driver, kept in memory.
export const createUserModel = () => {
  let user = { id: 1, username: 'Driver', driverType: 'renter', boundary: 200, goal: 800 };

  return {
    findById: () => user,
    updateSettings(id, fields) {
      user = { ...user, ...fields };
      return user;
    },
  };
};
