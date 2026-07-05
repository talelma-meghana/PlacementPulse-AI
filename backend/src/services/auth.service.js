const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const { env } = require('../config/env');
const User = require('../models/user.model');
const ApiError = require('../utils/api-error');

const publicUser = (user) => ({
  user_id: user.user_id,
  full_name: user.full_name,
  email: user.email,
  role: user.role,
});

const signAccessToken = (user) => jwt.sign(publicUser(user), env.jwt.accessSecret, {
  expiresIn: env.jwt.accessExpiresIn,
});

const signRefreshToken = (user) => jwt.sign({ user_id: user.user_id }, env.jwt.refreshSecret, {
  expiresIn: env.jwt.refreshExpiresIn,
});

const register = async (payload) => {
  const existing = await User.findByEmail(payload.email);
  if (existing) throw new ApiError(409, 'Email is already registered');

  const password_hash = await bcrypt.hash(payload.password, 12);
  const user = await User.createUser({
    full_name: payload.full_name,
    email: payload.email,
    password_hash,
    role: payload.role || 'student',
  });

  return issueTokens(user);
};

const login = async ({ email, password }) => {
  const user = await User.findByEmail(email);
  if (!user || !user.is_active) throw new ApiError(401, 'Invalid credentials');

  const matches = await bcrypt.compare(password, user.password_hash);
  if (!matches) throw new ApiError(401, 'Invalid credentials');

  return issueTokens(user);
};

const refresh = async (refreshToken) => {
  if (!refreshToken) throw new ApiError(401, 'Refresh token required');
  const decoded = jwt.verify(refreshToken, env.jwt.refreshSecret);
  const user = await User.findById(decoded.user_id);
  if (!user) throw new ApiError(401, 'Invalid refresh token');
  return issueTokens(user);
};

const issueTokens = (user) => ({
  user: publicUser(user),
  accessToken: signAccessToken(user),
  refreshToken: signRefreshToken(user),
});

module.exports = { register, login, refresh };
