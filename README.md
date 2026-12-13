# TP14 - Sistema de Reservas de Salas con Autenticación y Sesiones

## Descripción del proyecto

Este proyecto corresponde al Trabajo Práctico 14 del curso de Desarrollo Back-end con Node.js.

Consiste en una aplicación web para gestionar reservas de salas de estudio de una biblioteca, incorporando autenticación de usuarios y administración de sesiones mediante MongoDB.

El sistema permite consultar, buscar, crear, modificar y eliminar reservas. Las operaciones de escritura requieren que el usuario haya iniciado sesión.

## Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- EJS
- Express Session
- Connect Mongo
- bcryptjs
- Morgan
- Prettier
- ESLint

## Funcionalidades principales

### Gestión de reservas

- Listado de reservas registradas.
- Consulta del detalle de cada reserva.
- Búsqueda por nombre del estudiante.
- Filtrado por sala.
- Ordenamiento por nombre y cantidad de personas.
- Paginación de resultados.
- Registro de nuevas reservas.
- Edición de reservas.
- Actualización del estado de una reserva.
- Eliminación con confirmación previa.

### Autenticación de usuarios

- Registro de nuevas cuentas.
- Validación del correo electrónico.
- Normalización del correo electrónico.
- Validación de contraseñas.
- Encriptación de contraseñas mediante bcryptjs.
- Inicio de sesión.
- Cierre de sesión.
- Consulta de la sesión activa.
- Protección de rutas web y API.

### Administración de sesiones

Las sesiones se administran mediante `express-session` y se almacenan en MongoDB utilizando `connect-mongo`.

Configuración implementada:

- Nombre de la cookie: `reservas.sid`.
- Almacenamiento en la colección `sesiones`.
- Cookie HttpOnly.
- SameSite Lax.
- Duración de una hora.
- Cookie Secure en entorno de producción.
- Regeneración de sesión al iniciar sesión.
- Destrucción de sesión al cerrar sesión.

Se utiliza la conexión de Mongoose ya establecida, sin crear una conexión adicional para las sesiones.

## Requisitos previos

Para ejecutar el proyecto se necesita:

- Node.js y npm instalados.
- Una cuenta de MongoDB Atlas.
- Una base de datos configurada en MongoDB Atlas.
- Visual Studio Code u otro editor de código.

## Instalación

Clonar el repositorio o descargar el proyecto.

Abrir una terminal en la carpeta principal del proyecto y ejecutar:

```bash
npm install
```

Este comando instala las dependencias necesarias.

## Configuración de variables de entorno

Crear un archivo `.env` en la carpeta principal del proyecto.

Completar las siguientes variables:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=TU_CADENA_DE_CONEXION_DE_MONGODB
SESSION_SECRET=TU_SECRETO_ALEATORIO
```

### Configuración de MongoDB Atlas

La base de datos utilizada para este trabajo práctico es:

`reservas_salas_u14`

La colección de reservas es:

`reservas`

La colección de usuarios se administra mediante el modelo `Usuario` y la colección de sesiones se denomina:

`sesiones`

Reemplazar los valores de ejemplo por las credenciales y la cadena de conexión correspondientes al entorno local.

**Importante:** el archivo `.env` contiene información privada y no debe subirse al repositorio de GitHub. Se incluye `.env.example` como referencia para configurar el proyecto.

## Ejecución del proyecto

Para iniciar el servidor:

```bash
npm start
```

Para ejecutar el servidor en modo desarrollo:

```bash
npm run dev
```

Una vez iniciado correctamente, acceder desde el navegador a:

http://localhost:3000

## Rutas web principales

| Ruta | Funcionalidad |
|---|---|
| `/` | Página de inicio |
| `/reservas` | Listado de reservas |
| `/reservas/nueva` | Formulario de nueva reserva (requiere sesión) |
| `/reservas/:id` | Detalle de una reserva |
| `/reservas/:id/editar` | Formulario de edición (requiere sesión) |
| `/reservas/:id/estado` | Formulario de actualización de estado (requiere sesión) |
| `/reservas/:id/eliminar` | Confirmación de eliminación (requiere sesión) |
| `/registro` | Registro de usuarios |
| `/login` | Inicio de sesión |
| `/logout` | Cierre de sesión mediante POST |
| `/estado` | Estado del sistema |

## Rutas de autenticación API

Todas las rutas de autenticación utilizan el prefijo `/api/auth`.

| Método | Ruta | Funcionalidad |
|---|---|---|
| POST | `/api/auth/registro` | Registrar un usuario |
| POST | `/api/auth/login` | Iniciar sesión |
| GET | `/api/auth/sesion` | Consultar sesión activa |
| POST | `/api/auth/logout` | Cerrar sesión |

## Rutas de reservas API

| Método | Ruta | Funcionalidad |
|---|---|---|
| GET | `/api/reservas` | Listar reservas |
| GET | `/api/reservas/consulta` | Consultar reservas |
| GET | `/api/reservas/:id` | Obtener una reserva |
| POST | `/api/reservas` | Crear una reserva (requiere sesión) |
| PUT | `/api/reservas/:id` | Actualizar una reserva (requiere sesión) |
| PATCH | `/api/reservas/:id` | Actualizar parcialmente una reserva (requiere sesión) |
| DELETE | `/api/reservas/:id` | Eliminar una reserva (requiere sesión) |

## Seguridad y validaciones

- Las contraseñas no se almacenan en texto plano.
- Se utiliza bcryptjs para generar hashes de contraseñas.
- Las contraseñas deben tener al menos 12 caracteres y no superar los 72 bytes.
- Los correos electrónicos se normalizan antes de registrarse.
- Se controla la existencia de cuentas duplicadas.
- Las rutas de escritura están protegidas mediante middleware de autenticación.
- Las solicitudes no autenticadas a la API reciben una respuesta HTTP 401 en formato JSON.
- Las solicitudes web no autenticadas son redirigidas al formulario de inicio de sesión.
- Los datos privados y las contraseñas no se incluyen en las respuestas de autenticación.

## Comprobación de calidad del código

Para verificar el formato y la calidad del código ejecutar:

```bash
npm run check
```

Este comando ejecuta:

- Prettier para comprobar el formato.
- ESLint para detectar errores y advertencias en el código fuente.

## Pruebas realizadas

Durante el desarrollo se verificaron las siguientes funcionalidades:

1. Conexión exitosa con MongoDB Atlas.
2. Registro de usuarios.
3. Validación de credenciales.
4. Inicio de sesión mediante API y formulario web.
5. Consulta de sesión activa.
6. Cierre de sesión mediante API y formulario web.
7. Almacenamiento de sesiones en MongoDB.
8. Protección de rutas de escritura.
9. Redirección al inicio de sesión cuando no existe una sesión activa.
10. Creación de reservas.
11. Consulta y búsqueda de reservas.
12. Edición de reservas.
13. Eliminación de reservas con confirmación.
14. Persistencia de los datos en MongoDB Atlas.
15. Comprobación de formato y calidad mediante Prettier y ESLint.

## Estructura general del proyecto

```text
tp-14-salas-sesiones-mongodb/
│
├── public/
│   └── css/
│
├── scripts/
│
├── src/
│   ├── config/
│   ├── controladores/
│   ├── middleware/
│   ├── modelos/
│   ├── rutas/
│   ├── servicios/
│   ├── app.js
│   └── index.js
│
├── views/
│   ├── reservas/
│   ├── login.ejs
│   ├── registro.ejs
│   └── layout.ejs
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Consideraciones finales

Este trabajo práctico continúa el desarrollo del sistema de reservas iniciado en los trabajos anteriores e incorpora autenticación de usuarios y administración de sesiones persistentes en MongoDB.

Las operaciones de escritura requieren autenticación. En esta etapa, cualquier usuario autenticado puede gestionar las reservas, sin restricciones de propiedad sobre ellas.

