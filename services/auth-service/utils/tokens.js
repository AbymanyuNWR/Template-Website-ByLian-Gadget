const jwt = require('jsonwebtoken');
const { security } = require('@bylian/config');

/**
 * Enterprise Token Management
 * Handles signing and verification for multifactor/multidevice architecture.
 */
exports.signToken = (payload, secret, expiry) => {
  return jwt.sign(payload, secret, {
    expiresIn: expiry
  });
};

exports.createSendToken = (user, statusCode, res) => {
  const accessToken = this.signToken(
    { id: user._id, role: user.role },
    security.jwtAccessSecret,
    security.jwtAccessExpiry
  );

  const refreshToken = this.signToken(
    { id: user._id },
    security.jwtRefreshSecret,
    security.jwtRefreshExpiry
  );

  // Set refresh token as HttpOnly Cookie
  const cookieOptions = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Strict'
  };

  res.cookie('refreshToken', refreshToken, cookieOptions);

  // Remove password from output
  user.password = undefined;

  res.status(statusCode).json({
    status: 'success',
    token: accessToken,
    data: { user }
  });

  return refreshToken;
};
