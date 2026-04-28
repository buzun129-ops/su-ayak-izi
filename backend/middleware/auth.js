/**
 * Session kimlik doğrulama middleware'i.
 * İstek header'ında x-session-id olmasını zorunlu kılar.
 */
module.exports = function sessionAuth(req, res, next) {
  const sessionId =
    req.headers["x-session-id"] ||
    req.query.sessionId          ||
    req.params.sessionId;

  if (!sessionId || sessionId.trim() === "") {
    return res.status(401).json({
      success: false,
      error: "Oturum kimliği (x-session-id) gerekli",
    });
  }

  req.sessionId = sessionId.trim();
  next();
};
