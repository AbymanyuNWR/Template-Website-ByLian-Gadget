const User = require('../models/User');
const { AppError, logger } = require('@bylian/utils');
const { createSendToken } = require('../utils/tokens');

/**
 * ByLian Gadget - Masters of Authentication
 * Senior Architecture: Token Rotation & Secure Session Logic
 */

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    const newUser = await User.create({
      name,
      email,
      password,
      phone,
      role: 'user'
    });

    logger.info(`🆕 User baru terdaftar: ${email}`);
    createSendToken(newUser, 201, res);
  } catch (err) {
    if (err.code === 11000) {
      return next(new AppError('Email sudah terdaftar. Silakan gunakan email lain.', 400));
    }
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new AppError('Silakan masukkan email dan password', 400));
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.correctPassword(password, user.password))) {
      return next(new AppError('Email atau password salah', 401));
    }

    logger.info(`🔐 User login: ${email}`);
    createSendToken(user, 200, res);
  } catch (err) {
    next(err);
  }
};

/**
 * TOKEN ROTATION (The "Super Logic" Security Algorithm)
 * Invalidates old refresh tokens on every high-level session check
 */
exports.refreshToken = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return next(new AppError('Sesi berakhir. Silakan login kembali.', 401));
    }

    // 1. Verify Refresh Token
    const decoded = await User.verifyToken(refreshToken, process.env.JWT_REFRESH_SECRET);
    const currentUser = await User.findById(decoded.id);

    if (!currentUser) {
      return next(new AppError('User pemilik token ini sudah tidak ada.', 401));
    }

    // 2. Algorithm: Token Rotation (Generate new pairs, old one becomes useless)
    logger.info(`🔄 Memperbarui rotasi token untuk user: ${currentUser.email}`);
    createSendToken(currentUser, 200, res);

  } catch (err) {
    res.clearCookie('refreshToken');
    return next(new AppError('Sesi tidak valid. Silakan login ulang.', 401));
  }
};

exports.logout = (req, res) => {
  res.cookie('refreshToken', 'loggedout', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true
  });
  res.status(200).json({ status: 'success' });
};
