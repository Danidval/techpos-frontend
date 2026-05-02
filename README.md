# 🔧 TechPOS - Frontend

**TechPOS** es un sistema integral para la gestión de servicios técnicos y reparaciones. Esta interfaz de usuario ha sido desarrollada con **React** para proporcionar una experiencia fluida, segura y eficiente en el control de operaciones, inventario y administración de personal.

---

## 🚀 Características Principales

- **Gestión de Usuarios (CRUD):** Control total sobre el personal, incluyendo roles (Admin, Técnico, Recepcionista, Inventario) y especialidades técnicas.
- **Seguridad y Autenticación:** Sistema de login con persistencia en `localStorage` y protección de rutas mediante un middleware de seguridad (`PrivateRoute`).
- **Panel de Control (Dashboard):** Visualización de métricas críticas (KPIs) como reparaciones activas, alertas de stock bajo y garantías por expirar.
- **Interfaz Responsiva:** Diseño moderno y adaptable mediante CSS personalizado, con un sidebar dinámico para la navegación por módulos.
- **Comunicación con Backend:** Integración completa con API REST (Spring Boot) utilizando **Axios** y manejo de sesiones con `withCredentials`.

---

## 🛠️ Tecnologías Utilizadas

- **React 18:** Biblioteca principal para la interfaz.
- **React Router DOM v6:** Gestión de navegación y rutas protegidas.
- **Axios:** Cliente HTTP para el consumo de servicios API.
- **CSS3:** Estilizado modular y diseño responsivo.

---

## 📂 Estructura del Proyecto

```text
src/
├── components/     # Componentes reutilizables (Botones, Inputs, Sidebar, etc.)
├── pages/          # Vistas principales (Login, Dashboard, UsuariosLista)
├── services/       # Capa de comunicación con la API (Axios config)
├── styles/         # Archivos de estilos globales y modulares
├── App.jsx         # Configuración de rutas y seguridad
└── main.jsx        # Punto de entrada de la aplicación
```

---

## ⚙️ Instalación y Configuración

Sigue estos pasos para ejecutar el proyecto localmente:

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Danidval/techpos-frontend.git
   cd techpos-frontend
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar el Backend:**
   Asegúrate de que el servidor Spring Boot esté corriendo en `http://localhost:8080`. Puedes ajustar la URL base en `src/services/api.js`.

4. **Iniciar el entorno de desarrollo:**
   ```bash
   npm run dev
   ```

---

## 🔐 Credenciales de Prueba

Para acceder al sistema en el entorno de desarrollo, puedes utilizar las siguientes cuentas preconfiguradas en el backend:

| Rol | Usuario | Contraseña |
| :--- | :--- | :--- |
| **Administrador** | `admin` | `123` |
| **Técnico** | `carlos` | `123` |
| **Recepcionista** | `laura` | `123` |

---

## ✒️ Autor

- **Danid Vallejos** - *Desarrollo Inicial y Arquitectura* - [TuGitHub](https://github.com/Danidval)

---

### Notas de Versión (v1.1)

- Implementación de hashing de contraseñas mediante Argon2 en el backend para máxima seguridad.
- Añadida validación RegEx para robustez de contraseñas en el formulario de usuarios.
- Integración de alertas visuales dinámicas para éxito y error.