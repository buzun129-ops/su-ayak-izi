const { validationResult } = require("express-validator");

/**
 * express-validator sonuçlarını kontrol eder.
 * Hata varsa 422 döner, yoksa next() çağırır.
 */
module.exports = function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      errors: errors.array().map((e) => ({ field: e.path, msg: e.msg })),
    });
  }
  next();
};
