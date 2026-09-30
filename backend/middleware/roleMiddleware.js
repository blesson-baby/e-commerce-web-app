// Usage: authorize('admin') or authorize('admin', 'delivery')
// Must be used AFTER the `protect` middleware, since it relies on req.user
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Requires role: ${allowedRoles.join(' or ')}`,
      });
    }

    next();
  };
};

module.exports = { authorize };
