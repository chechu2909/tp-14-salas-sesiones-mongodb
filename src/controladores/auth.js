const { usuarioServicio } = require("../servicios/usuarios");

const authControlador = {
  // REGISTRO API
  registrar: async (req, res, next) => {
    try {
      const usuario = await usuarioServicio.registrar(req.body);

      return res.status(201).json({
        mensaje: "Usuario registrado correctamente.",
        usuario,
      });
    } catch (error) {
      if (error.status) {
        return res.status(error.status).json({
          error: error.message,
        });
      }

      return next(error);
    }
  },

  // INICIO DE SESIÓN API
  iniciarSesion: async (req, res, next) => {
    try {
      const usuario = await usuarioServicio.iniciarSesion(req.body);

      req.session.regenerate((error) => {
        if (error) {
          return next(error);
        }

        req.session.usuario = usuario;

        req.session.save((errorGuardar) => {
          if (errorGuardar) {
            return next(errorGuardar);
          }

          return res.status(200).json({
            mensaje: "Inicio de sesión correcto.",
            usuario,
          });
        });
      });
    } catch (error) {
      if (error.status) {
        return res.status(error.status).json({
          error: error.message,
        });
      }

      return next(error);
    }
  },

  // CONSULTAR SESIÓN API
  consultarSesion: (req, res) => {
    if (!req.session.usuario) {
      return res.status(401).json({
        error: "No hay una sesión activa.",
      });
    }

    return res.status(200).json({
      usuario: req.session.usuario,
    });
  },

  // CERRAR SESIÓN API
  cerrarSesion: (req, res, next) => {
    req.session.destroy((error) => {
      if (error) {
        return next(error);
      }

      res.clearCookie("reservas.sid");

      return res.status(204).end();
    });
  },

  // MOSTRAR REGISTRO WEB
  mostrarRegistro: (req, res) => {
    return res.render("registro", {
      titulo: "Crear cuenta",
    });
  },

  // PROCESAR REGISTRO WEB
  registrarWeb: async (req, res, next) => {
    try {
      await usuarioServicio.registrar(req.body);

      return res.render("registro", {
        titulo: "Crear cuenta",
        mensaje: "Cuenta creada correctamente. Ya podés iniciar sesión.",
      });
    } catch (error) {
      if (error.status) {
        return res.status(error.status).render("registro", {
          titulo: "Crear cuenta",
          error: error.message,
        });
      }

      return next(error);
    }
  },

  // MOSTRAR LOGIN WEB
  mostrarLogin: (req, res) => {
    return res.render("login", {
      titulo: "Iniciar sesión",
    });
  },

  // PROCESAR LOGIN WEB
  iniciarSesionWeb: async (req, res, next) => {
    try {
      const usuario = await usuarioServicio.iniciarSesion(req.body);

      req.session.regenerate((error) => {
        if (error) {
          return next(error);
        }

        req.session.usuario = usuario;

        req.session.save((errorGuardar) => {
          if (errorGuardar) {
            return next(errorGuardar);
          }

          return res.redirect("/reservas");
        });
      });
    } catch (error) {
      if (error.status) {
        return res.status(error.status).render("login", {
          titulo: "Iniciar sesión",
          error: error.message,
        });
      }

      return next(error);
    }
  },

  // CERRAR SESIÓN WEB
  cerrarSesionWeb: (req, res, next) => {
    req.session.destroy((error) => {
      if (error) {
        return next(error);
      }

      res.clearCookie("reservas.sid");

      return res.redirect("/login");
    });
  },
};

module.exports = { authControlador };
