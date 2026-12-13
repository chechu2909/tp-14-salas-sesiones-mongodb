const bcrypt = require("bcryptjs");
const { Usuario } = require("../modelos/usuarioModel");

const usuarioServicio = {
  registrar: async ({ email, clave }) => {
    if (
      typeof email !== "string" ||
      typeof clave !== "string" ||
      !email.trim() ||
      !clave
    ) {
      const error = new Error("El email y la contraseña son obligatorios.");
      error.status = 400;
      throw error;
    }

    const emailNormalizado = email.trim().toLowerCase();

    if (!/^\S+@\S+\.\S+$/.test(emailNormalizado)) {
      const error = new Error("El formato del email no es válido.");
      error.status = 400;
      throw error;
    }

    if (clave.length < 12 || Buffer.byteLength(clave, "utf8") > 72) {
      const error = new Error(
        "La contraseña debe tener al menos 12 caracteres y no superar los 72 bytes.",
      );
      error.status = 400;
      throw error;
    }

    const claveHash = await bcrypt.hash(clave, 12);

    try {
      const usuario = await Usuario.create({
        email: emailNormalizado,
        claveHash,
      });

      return {
        id: usuario.id,
        email: usuario.email,
      };
    } catch (error) {
      if (error.code === 11000) {
        const duplicado = new Error("Ya existe una cuenta con ese email.");
        duplicado.status = 409;
        throw duplicado;
      }

      throw error;
    }
  },

  iniciarSesion: async ({ email, clave }) => {
    if (
      typeof email !== "string" ||
      typeof clave !== "string" ||
      !email.trim() ||
      !clave
    ) {
      const error = new Error("El email y la contraseña son obligatorios.");
      error.status = 400;
      throw error;
    }

    const emailNormalizado = email.trim().toLowerCase();

    if (!/^\S+@\S+\.\S+$/.test(emailNormalizado)) {
      const error = new Error("El formato del email no es válido.");
      error.status = 400;
      throw error;
    }

    const usuario = await Usuario.findOne({
      email: emailNormalizado,
    }).select("+claveHash");

    if (!usuario || !(await bcrypt.compare(clave, usuario.claveHash))) {
      const error = new Error("Email o contraseña incorrectos.");
      error.status = 401;
      throw error;
    }

    return {
      id: usuario.id,
      email: usuario.email,
    };
  },
};

module.exports = { usuarioServicio };
