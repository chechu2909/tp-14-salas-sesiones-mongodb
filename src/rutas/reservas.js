const express = require("express");
const router = express.Router();
const controladorReservas = require("../controladores/reservas");
const { exigirSesion } = require("../middleware/autenticacion");

// ============================================
// RUTAS DE LA API JSON (/api/reservas)
// ============================================
router.get("/api/reservas", controladorReservas.listarApi);
router.get("/api/reservas/consulta", controladorReservas.consultarApi);
router.get("/api/reservas/:id", controladorReservas.obtenerPorIdApi);
router.post("/api/reservas", exigirSesion, controladorReservas.crearApi);

router.put(
  "/api/reservas/:id",
  exigirSesion,
  controladorReservas.actualizarTotalApi,
);

router.patch(
  "/api/reservas/:id",
  exigirSesion,
  controladorReservas.actualizarParcialApi,
);

router.delete(
  "/api/reservas/:id",
  exigirSesion,
  controladorReservas.eliminarApi,
);
// ==========================================
// RUTA DE VISTAS HTML Y FORMULARIOS
// ==========================================

// Vista principal / Inicio
router.get("/", controladorReservas.inicioVista);

// Vista para ver el listado completo de reservas
router.get("/reservas", controladorReservas.listarVista);

// Formulario para crear una reserva
router.get(
  "/reservas/nueva",
  exigirSesion,
  controladorReservas.mostrarFormulario,
);

// Formulario para editar todos los datos
router.get(
  "/reservas/:id/editar",
  exigirSesion,
  controladorReservas.mostrarFormularioEdicion,
);

// Formulario para modificar únicamente el estado
router.get(
  "/reservas/:id/estado",
  exigirSesion,
  controladorReservas.mostrarFormularioEstado,
);
router.post(
  "/reservas/:id/estado",
  exigirSesion,
  controladorReservas.actualizarEstadoVista,
);

// Pantalla y confirmación de eliminación
router.get(
  "/reservas/:id/eliminar",
  exigirSesion,
  controladorReservas.mostrarConfirmacionEliminar,
);
router.post(
  "/reservas/:id/eliminar",
  exigirSesion,
  controladorReservas.eliminarVista,
);

// Vista de detalle: debe quedar después de las rutas específicas
router.get("/reservas/:id", controladorReservas.detalleVista);

// Recibir el formulario y reemplazar todos los datos
router.post(
  "/reservas/:id/editar",
  exigirSesion,
  controladorReservas.actualizarVista,
);

// Crear una nueva reserva
router.post("/reservas", exigirSesion, controladorReservas.crearVista);

// Vista de estado del sistema o de la API (enlace "Estado API")
router.get("/estado", controladorReservas.estadoSistema);

module.exports = router;
