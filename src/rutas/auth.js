const express = require("express");
const { authControlador } = require("../controladores/auth");

const router = express.Router();

// Registrar una nueva cuenta
router.post("/registro", authControlador.registrar);
// Iniciar sesión
router.post("/login", authControlador.iniciarSesion);
// Consultar sesión activa
router.get("/sesion", authControlador.consultarSesion);
// Cerrar sesión
router.post("/logout", authControlador.cerrarSesion);

module.exports = router;
