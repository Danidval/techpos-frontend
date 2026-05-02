/**
 * Componente principal de la aplicación TechPOS V1.
 * 
 * Gestiona el enrutamiento global de la aplicación utilizando React Router DOM.
 * Implementa un sistema de seguridad basado en rutas protegidas para asegurar
 * que solo usuarios autenticados accedan a los módulos de gestión.
 * 
 * @author Danid Vallejos
 * @version 1.1
 */
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UsuariosLista from './pages/UsuariosLista';
import UsuarioForm from './pages/UsuarioForm';
import PrivateRoute from './components/PrivateRoute';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta pública: Acceso al formulario de inicio de sesión */}
        <Route path="/login" element={<Login />} />

        {/* 
            RUTAS PROTEGIDAS
            El componente <PrivateRoute> verifica la existencia de una sesión activa 
            antes de renderizar la página solicitada.
        */}
        
        {/* Panel principal de control */}
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />

        {/* Módulo de gestión de usuarios: Lista general */}
        <Route path="/usuarios" element={
          <PrivateRoute>
            <UsuariosLista />
          </PrivateRoute>
        } />

        {/* Módulo de gestión de usuarios: Registro de nuevo personal */}
        <Route path="/usuarios/nuevo" element={
          <PrivateRoute>
            <UsuarioForm />
          </PrivateRoute>
        } />

        {/* Módulo de gestión de usuarios: Edición de registros existentes mediante ID */}
        <Route path="/usuarios/editar/:id" element={
          <PrivateRoute>
            <UsuarioForm />
          </PrivateRoute>
        } />

        {/* Redirección automática: Envía al usuario al login por defecto si intenta acceder a la raíz */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* Redirección para rutas no encontradas (Opcional) */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;