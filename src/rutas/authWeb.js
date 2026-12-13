const express = require("express");
const { authControlador } = require("../controladores/auth");

const router = express.Router();

// Mostrar formulario de registro
router.get("/registro", authControlador.mostrarRegistro);

// Procesar registro
router.post("/registro", authControlador.registrarWeb);

// Mostrar formulario de inicio de sesión
router.get("/login", authControlador.mostrarLogin);

// Procesar inicio de sesión
router.post("/login", authControlador.iniciarSesionWeb);

// Cerrar sesión desde la web
router.post("/logout", authControlador.cerrarSesionWeb);

module.exports = router;
