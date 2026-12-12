const rateLimit = require("express-rate-limit");

const base = { standardHeaders: true, legacyHeaders: false };

exports.apiLimiter = rateLimit({
  ...base,
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: { message: "Too many requests, please try again later" },
});

exports.loginLimiter = rateLimit({
  ...base,
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: "Too many login attempts, please try again in 15 minutes" },
});
