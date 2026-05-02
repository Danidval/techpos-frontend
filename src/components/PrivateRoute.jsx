/**
 * Componente de Ruta Privada (Guard).
 * 
 * Actúa como un middleware de seguridad en el frontend. Verifica la existencia
 * de una sesión activa en el almacenamiento local antes de permitir el acceso
 * a los componentes protegidos del sistema TechPOS.
 * 
 * @author Danid Vallejos
 * @version 1.1
 * @param {Object} children - El componente o página que se intenta visualizar.
 */
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  // 1. Recuperamos el objeto de usuario almacenado durante el login exitoso
  const user = localStorage.getItem('user');

  /**
   * 2. LÓGICA DE CONTROL DE ACCESO:
   * Si no existe un usuario en el localStorage, significa que la sesión no ha
   * sido iniciada o ha expirado. En tal caso, se redirige al login.
   */
  if (!user) {
    // El atributo 'replace' limpia el historial para que el usuario no pueda
    // volver atrás a la ruta protegida tras ser expulsado.
    return <Navigate to="/login" replace />;
  }

  // 3. Si la sesión existe, permitimos el renderizado de la página solicitada
  return children;
};

export default PrivateRoute;