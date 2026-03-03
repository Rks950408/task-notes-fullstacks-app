export const authRequire = (req, res, next) => {
  // Fake logged-in user
  req.user = {
    id: 1,
    email: "demo@example.com",
    full_name: "Demo User",
  };

  next();
};

