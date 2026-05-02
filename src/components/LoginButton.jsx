/**
 * Componente: LoginButton (Botón de Acción con Estado de Carga).
 * 
 * Este componente centraliza la lógica visual de los botones que realizan
 * peticiones al servidor. Su función principal es prevenir múltiples clics
 * y dar feedback visual durante procesos de espera (como el inicio de sesión).
 * 
 * @author Danid Vallejos
 * @version 1.0
 * 
 * @param {boolean} loading - Estado que indica si hay una petición en curso.
 * @param {ReactNode} children - El texto o elementos que irán dentro del botón.
 * @param {function} onClick - Función a ejecutar al hacer clic (opcional para botones 'submit').
 */
import React from 'react';

const LoginButton = ({ loading, children, onClick }) => {
  return (
    <button
      type="submit"
      className={`btn-login ${loading ? 'btn-disabled' : ''}`}
      /** 
       * 1. Seguridad de Procesos: 
       * Si 'loading' es verdadero, el botón se bloquea automáticamente. 
       * Esto evita que el usuario envíe dos veces el mismo formulario (doble post).
       */
      disabled={loading}
      onClick={onClick}
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: loading ? 'not-allowed' : 'pointer',
        transition: 'all 0.3s ease'
      }}
    >
      {/* 
          2. Feedback Dinámico: 
          Cambiamos el contenido del botón según el estado del sistema.
      */}
      {loading ? (
        <div className="loader-container">
          {/* Aquí podrías insertar un pequeño spinner CSS si lo deseas */}
          <span>🔄 Cargando...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};

export default LoginButton;