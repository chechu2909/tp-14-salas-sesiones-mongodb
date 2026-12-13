const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "El correo electrónico es obligatorio."],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "El formato del email no es válido."],
    },
    claveHash: {
      type: String,
      required: [true, "La contraseña es obligatoria."],
      select: false,
    },
  },
  {
    versionKey: false,
    toJSON: {
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.claveHash;
        delete ret._id;
        return ret;
      },
    },
  },
);

const Usuario = mongoose.model("Usuario", usuarioSchema);

module.exports = { Usuario };
