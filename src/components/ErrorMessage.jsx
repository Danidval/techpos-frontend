/**
 * Componente Reutilizable: ErrorMessage (Alertas de Sistema).
 * 
 * Centraliza la lógica de visualización de notificaciones para el usuario.
 * Permite renderizar mensajes de error o éxito de manera uniforme en toda 
 * la aplicación, facilitando el mantenimiento y la consistencia visual.
 * 
 * @author Danid Vallejos
 * @version 1.0
 * @param {string} message - El texto descriptivo que se mostrará al usuario.
 * @param {string} type - El tipo de alerta ('success' para éxito, cualquier otro para error).
 */
import React from 'react';

const ErrorMessage = ({ message, type }) => {
  // 1. Renderizado condicional: Si no hay mensaje, el componente no ocupa espacio en el DOM
  if (!message) return null;

  /**
   * 2. Lógica de Estilizado Dinámico:
   * Se asigna la clase CSS correspondiente según el propósito de la notificación.
   * Esto permite que el componente sea versátil (Polimorfismo).
   */
  const alertClass = type === 'success' ? 'alert-success' : 'alert-danger';

  return (
    <div className={`alert ${alertClass}`} style={{
      padding: '10px 15px',
      borderRadius: '4px',
      marginBottom: '15px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      fontWeight: '500'
    }}>
      {/* 3. Indicadores Visuales (Emoji/Icono) según el contexto */}
      <span style={{ fontSize: '1.2rem' }}>
        {type === 'success' ? '✅' : '❌'}
      </span>
      
      {/* 4. Mensaje dinámico */}
      <span>{message}</span>
    </div>
  );
};

export default ErrorMessage;