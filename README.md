# 🖥️ Project Manager — Frontend

> Interfaz web reactiva para el sistema **SaaS Multi-Tenant** de gestión de proyectos. Permite a un usuario autenticarse, seleccionar su workspace activo y gestionar proyectos según su rol (**Admin**, **Editor**, **Lector**), implementada con React 19 y arquitectura Feature-based.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Lenguaje | TypeScript ~6.0.2 |
| UI Library | React 19 |
| Bundler | Vite 8 |
| Estilos | Tailwind CSS v4 |
| HTTP Client | Axios |
| Routing | React Router DOM v7 |
| Estado global | React Context API |
| Contenedor | Docker (Node 20 build + Nginx serve) |

---

## 📐 Decisiones de Arquitectura

### ¿Por qué Feature-based?

La arquitectura organiza el código por dominio de negocio, no por tipo de archivo. Cada feature es un módulo autónomo con sus propios componentes, servicios, hooks y tipos — facilitando el mantenimiento y la escalabilidad.

```
src/
├── app/routes/       # Routing + guards por fase de auth
├── core/             # Axios, tipos globales, storage
└── features/
    ├── auth/         # Login, AuthContext, JWT
    ├── workspace/    # Selector de workspace, roles
    └── projects/     # Dashboard, tabla, creación
```

### ¿Por qué dos tokens JWT?

El flujo de autenticación maneja dos fases:

```
POST /auth/login
  └─► preAuthToken (5 min) — identifica al usuario, lista sus workspaces

POST /auth/token  (con preAuthToken + workspaceId)
  └─► accessToken (1 hora) — contiene workspaceId + role del contexto activo
```

Esto permite cambiar de workspace sin cerrar sesión — el `preAuthToken` se conserva en memoria mientras la sesión esté activa.

### Routing por fases de autenticación

| Fase | Token activo | Ruta |
|---|---|---|
| `unauthenticated` | ninguno | `/login` |
| `pre_authenticated` | preAuthToken | `/workspace` |
| `authenticated` | accessToken | `/dashboard` |

Los guards en `AppRoutes.tsx` redirigen automáticamente según la fase actual.

---

## ✅ Requisitos Previos

Para ejecutar con Docker (**recomendado**):
- [Docker](https://www.docker.com/) instalado y corriendo
- [Docker Compose](https://docs.docker.com/compose/) v2+
- Backend corriendo (ver repositorio del backend)

Para ejecutar en local sin Docker:
- Node.js 20+
- npm 9+
- Backend corriendo en `http://localhost:8080`

---

## 🚀 Ejecución con Docker

### 1. Clonar el repositorio

```bash
git clone https://github.com/Jaiderin123/software-colombia-technical-test-frontend.git
cd software-colombia-technical-test-frontend
```

### 2. Levantar el contenedor

```bash
docker compose up --build
```

```
✅ frontend → localhost:80
```

> ⚠️ Este repositorio solo contiene el frontend. Para el sistema completo
> (BD + Backend + Frontend) consulta el repositorio principal del proyecto.

### 3. Detener el contenedor

```bash
docker compose down
```

---

## ⚙️ Ejecución en Local (Sin Docker)

### 1. Clonar el repositorio

```bash
git clone https://github.com/Jaiderin123/software-colombia-technical-test-frontend.git
cd software-colombia-technical-test-frontend
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

### 4. Ejecutar en modo desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

---

## 🔐 Usuarios Precargados

Todos los usuarios tienen la misma contraseña: **`admin123`**

| Email | Nombre | Workspace Alfa | Workspace Beta |
|---|---|---|---|
| `test@software-colombia.com` | Usuario Prueba | ADMIN | LECTOR |
| `carlos.dev@software-colombia.com` | Carlos Developer | EDITOR | ADMIN |
| `laura.qa@software-colombia.com` | Laura QA | LECTOR | EDITOR |
| `andres.pm@software-colombia.com` | Andres PM | ADMIN | ADMIN |
| `sofia.design@software-colombia.com` | Sofia UI/UX | EDITOR | LECTOR |

---

## 🗺️ Flujo de la Aplicación

```
/login
  └─► Ingresar credenciales
        └─► /workspace
              └─► Seleccionar workspace (Alfa o Beta)
                    └─► /dashboard
                          ├─► Ver lista de proyectos
                          ├─► Crear proyecto (solo ADMIN / EDITOR)
                          ├─► Cambiar workspace (sin cerrar sesión)
                          └─► Cerrar sesión → /login
```

### Comportamiento por rol en el dashboard

| Rol | Ver proyectos | Botón "Crear Proyecto" |
|---|---|---|
| ADMIN | ✅ | ✅ Visible |
| EDITOR | ✅ | ✅ Visible |
| LECTOR | ✅ | ❌ Oculto |

---

## 📡 Endpoints consumidos

Base URL: `http://localhost:8080/api/v1`

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/auth/login` | Login con credenciales → `preAuthToken` + workspaces |
| POST | `/auth/token?workspaceRequest_Id={id}` | Intercambio de contexto → `accessToken` con rol |
| GET | `/project/` | Lista proyectos del workspace activo |
| POST | `/project/` | Crea proyecto (403 si LECTOR) |

---

## 🧱 Principios Aplicados

- **SOLID** — cada módulo tiene una responsabilidad clara y delimitada.
- **DRY** — lógica de auth centralizada en `AuthContext`, estilos en clases globales `cp-*`.
- **KISS** — flujos simples, sin sobre-ingeniería.
- **Clean Code** — nombres descriptivos, separación estricta de capas.
- **Stateless** — toda la información de sesión viaja en los tokens JWT, sin estado en servidor.

---

## 📁 Estructura del Proyecto

```
src/
├── app/
│   └── routes/
│       └── AppRoutes.tsx         # Rutas + guards por AuthPhase
├── core/
│   ├── api/client.ts             # Axios + interceptores JWT
│   ├── config/constants.ts       # API_BASE_URL
│   ├── storage/authStorage.ts    # localStorage accessToken
│   └── types/api.ts              # ApiResponse<T>
└── features/
    ├── auth/
    │   ├── components/           # LoginForm, LoginView
    │   ├── context/AuthContext.tsx
    │   ├── hooks/useAuth.ts
    │   ├── services/auth.service.ts
    │   ├── types/auth.ts
    │   └── utils/jwt.ts
    ├── workspace/
    │   ├── components/           # WorkspaceSelector, WorkspaceSelectorView
    │   ├── hooks/useWorkspace.ts
    │   ├── services/workspaceAuth.service.ts
    │   ├── types/workspace.ts
    │   └── utils/roleStyles.ts
    └── projects/
        ├── components/           # DashboardView, ProjectList, CreateProjectModal
        ├── hooks/useProjects.ts
        ├── services/project.service.ts
        └── types/project.ts
```

---

## 🧪 Scripts disponibles

```bash
npm run dev      # Servidor de desarrollo (puerto 5173)
npm run build    # Build de producción
npm run preview  # Preview del build
npm run lint     # Análisis estático con ESLint
```

---

<div align="center">
  <sub>Desarrollado por <strong>Jaider Betancur</strong> ( <strong>torrezjaider10@gmail.com</strong> ) como prueba técnica para Software Colombia.</sub>
</div>