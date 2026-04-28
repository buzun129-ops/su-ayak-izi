/**
 * Global hata yakalama middleware'i.
 * Express'te 4 parametreli fonksiyon olarak tanımlanmalı.
 */
module.exports = function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  const status = err.status || err.statusCode || 500;
  const message = err.message || "Beklenmeyen bir sunucu hatası oluştu";

  if (process.env.NODE_ENV !== "production") {
    console.error(`[${new Date().toISOString()}] ${status} ${req.method} ${req.path} —`, err.stack || message);
  }

  res.status(status).json({
    success: false,
    error:   message,
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
};
