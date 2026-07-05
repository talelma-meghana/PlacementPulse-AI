const jwt = require('jsonwebtoken');
const { env } = require('../config/env');
const ApiError = require('../utils/api-error');

const authenticate = (req, _res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : req.cookies.accessToken;

  if (!token) {
    return next(new ApiError(401, 'Authentication required'));
  }

  try {
    req.user = jwt.verify(token, env.jwt.accessSecret);
    return next();
  } catch {
    return next(new ApiError(401, 'Invalid or expired token'));
  }
};

module.exports = { authenticate };
