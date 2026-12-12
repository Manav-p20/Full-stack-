const { validationResult } = require("express-validator");

// Check the validation rules added to the current route.
module.exports = function validate(req, res, next) {
  const result = validationResult(req);

  if (result.isEmpty()) {
    return next();
  }

  const messages = result.array().map((error) => error.msg);
  return res.status(400).json({ message: messages.join(", ") });
};
