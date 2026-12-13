function exigirSesion(req, res, next) {
  if (req.session && req.session.usuario) {
    return next();
  }

  // Si es una solicitud de la API, responder en formato JSON.
  if (req.originalUrl.startsWith("/api/")) {
    return res.status(401).json({
      error: "Debes iniciar sesión para realizar esta operación.",
    });
  }

  // Si es una solicitud web, redirigir al formulario de inicio de sesión.
  return res.redirect(303, "/login");
}

module.exports = {
  exigirSesion,
};
