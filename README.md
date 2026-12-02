# Tareas App

Aplicación web para gestionar tareas y categorías. Consume la API de Tareas y permite registro con verificación por correo, inicio de sesión y administración completa de ambas entidades.

- **Aplicación desplegada:** https://tareas-frontend-ebon.vercel.app
- **API desplegada:** https://tareas-backend-lc64.onrender.com/api/health
- **Repositorio del backend:** https://github.com/benjavaldez2812-oss/tareas-backend

## Tecnologías

React 18, Vite, React Router y CSS propio con diseño responsivo (de 320 px a 2000 px o más).

## Funcionalidades

- Registro de usuarios y verificación de cuenta mediante el enlace recibido por correo.
- Inicio de sesión con JWT y rutas protegidas.
- Tareas: listado con filtros por estado, categoría y búsqueda por título; detalle; creación; edición y eliminación.
- Categorías: listado, creación, edición y eliminación.
- Manejo de estados de carga y mensajes de error provenientes de la API.

## Estructura

```
src/
├── pages/          Login, Register, VerifyEmail, Tasks, TaskDetail, TaskForm, Categories
├── api.js          Cliente HTTP con el token Bearer
├── AuthContext.jsx Estado de autenticación
├── App.jsx         Rutas y navegación
└── styles.css      Estilos responsivos
```

## Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL base de la API, terminada en `/api` |

Se incluye un archivo `.env.example` como referencia.

## Ejecución en desarrollo

```bash
npm install
npm run dev
```

## Despliegue

Desplegado en Vercel. El archivo `vercel.json` define la reescritura de rutas necesaria para la aplicación de página única.