/**
 * Componente: TopBar (Barra Superior de Sesión).
 * 
 * Este componente proporciona el contexto del usuario autenticado en la interfaz.
 * Gestiona el cierre de sesión tanto en el cliente (localStorage) como en el 
 * servidor (vía fetch), asegurando una salida limpia del sistema.
 * 
 * @author Danid Vallejos
 * @version 1.1
 * 
 * @param {string} user - Nombre del usuario actual para mostrar en el perfil.
 * @param {string} rol - Cargo/Rol del usuario (Admin, Técnico, etc.).
 * @param {function} onLogout - Callback opcional para ejecutar lógica extra al salir.
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';

const TopBar = ({ user, rol, onLogout }) => {
  const navigate = useNavigate();

  /**
   * Finaliza la sesión del usuario.
   * Realiza una petición POST al servidor para invalidar la sesión y 
   * limpia las credenciales locales para prevenir accesos no autorizados.
   */
  const handleLogout = () => {
    // 1. Notificar al servidor sobre el cierre de sesión
    fetch('http://localhost:8080/logout', { 
      method: 'POST', 
      credentials: 'include' 
    })
    .finally(() => {
      // 2. Limpieza de persistencia local (Seguridad del lado del cliente)
      localStorage.removeItem('user');
      
      // 3. Redirección al área pública (Login)
      navigate('/login');
    });

    if (onLogout) onLogout();
  };

  return (
    <div className="top-bar" style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 30px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      {/* Indicador de ubicación actual */}
      <div className="page-title" style={{ fontWeight: '600', fontSize: '18px' }}>
        Panel de Control TechPOS
      </div>

      <div className="user-info" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Perfil de Usuario con Avatar Dinámico */}
        <div className="user-name" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div className="avatar" style={{
            width: '35px',
            height: '35px',
            backgroundColor: '#3498db',
            borderRadius: '50%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'white',
            fontWeight: 'bold'
          }}>
            {/* Generación de inicial automática */}
            {user ? user.charAt(0).toUpperCase() : 'U'}
          </div>
          <span style={{ fontSize: '14px' }}>
            <strong>{user || 'Usuario'}</strong>
          </span>
        </div>

        {/* Etiqueta de Rol (Referencia a la tabla Usuario en BD) */}
        <span className="role-badge" style={{
          backgroundColor: '#e8f4fd',
          color: '#3498db',
          padding: '4px 12px',
          borderRadius: '15px',
          fontSize: '12px',
          fontWeight: '600'
        }}>
          {rol || 'Invitado'}
        </span>

        {/* Acción de Cierre de Sesión */}
        <button 
          onClick={handleLogout} 
          className="logout-btn"
          style={{
            background: 'none',
            border: 'none',
            color: '#e74c3c',
            cursor: 'pointer',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
          }}
        >
          🚪 Salir
        </button>
      </div>
    </div>
  );
};

export default TopBar;