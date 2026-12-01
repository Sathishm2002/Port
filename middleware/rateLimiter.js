const rateLimit = require('express-rate-limit');

const buildLimiter = (windowMinutes, max, message) =>
  rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message,
    },
  });

const apiLimiter = buildLimiter(
  15,
  100,
  'Too many requests from this IP, please try again later.'
);

const contactLimiter = buildLimiter(
  15,
  5,
  'Too many contact submissions from this IP, please try again in 15 minutes.'
);

const authLimiter = buildLimiter(
  15,
  10,
  'Too many login attempts from this IP, please try again in 15 minutes.'
);

module.exports = { apiLimiter, contactLimiter, authLimiter };

