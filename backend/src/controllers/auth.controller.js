const AuthService = require('../services/auth.service');
const asyncHandler = require('../utils/async-handler');
const { env } = require('../config/env');

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: env.cookieSecure,
};

const sendAuth = (res, statusCode, payload) => {
  res.cookie('accessToken', payload.accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
  res.cookie('refreshToken', payload.refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });
  res.status(statusCode).json({ success: true, data: payload });
};

exports.register = asyncHandler(async (req, res) => {
  const payload = await AuthService.register(req.body);
  sendAuth(res, 201, payload);
});

exports.login = asyncHandler(async (req, res) => {
  const payload = await AuthService.login(req.body);
  sendAuth(res, 200, payload);
});

exports.refresh = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken || req.body.refreshToken;
  const payload = await AuthService.refresh(token);
  sendAuth(res, 200, payload);
});

exports.logout = asyncHandler(async (_req, res) => {
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken');
  res.json({ success: true, message: 'Logged out successfully' });
});

exports.me = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.user });
});
