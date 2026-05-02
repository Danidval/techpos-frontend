/**
 * Componente UsuariosLista (Vista General de Administración).
 * 
 * Renderiza una tabla dinámica con el personal registrado en el sistema TechPOS.
 * Permite la búsqueda, edición y eliminación de registros, integrando
 * lógica de filtrado local para optimizar el rendimiento de la interfaz.
 * 
 * @author Danid Vallejos
 * @version 1.1
 */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';
import { getUsuarios, deleteUsuario } from '../services/api';

const UsuariosLista = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // Verificación de sesión local al montar el componente
    const stored = localStorage.getItem('user');
    if (stored) setUserData(JSON.parse(stored));
    
    cargarUsuarios();
  }, []);

  /**
   * Obtiene la lista de usuarios desde el backend.
   * Implementa manejo de errores basado en códigos de estado HTTP.
   */
  const cargarUsuarios = async () => {
    setLoading(true);
    setError(''); 
    try {
      // Llamada al servicio Axios configurado previamente
      const data = await getUsuarios();
      setUsuarios(data);
    } catch (err) {
      // Diferenciamos errores de permisos (403) de errores generales de red
      const msg = err.response?.status === 403 
        ? 'Acceso denegado: No tienes permisos de administrador para ver esta lista.' 
        : 'Error de conexión al cargar la lista de usuarios.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Gestiona la eliminación de un usuario.
   * Utiliza una actualización optimista del estado para mejorar la experiencia de usuario (UX).
   * @param {number} id - ID único del usuario a eliminar.
   */
  const handleDelete = async (id) => {
    // Confirmación nativa antes de proceder con una acción destructiva
    if (!window.confirm('¿Está seguro de eliminar este usuario? Esta acción no se puede deshacer.')) return;
    
    try {
      await deleteUsuario(id);
      
      /**
       * OPTIMIZACIÓN: En lugar de recargar toda la lista desde la DB, 
       * removemos el elemento del estado local para una respuesta inmediata.
       */
      setUsuarios(usuarios.filter(u => u.idUsuario !== id));
      alert('Usuario eliminado correctamente.');
    } catch (err) {
      console.error("Error al eliminar:", err);
      alert('No se pudo completar la eliminación. Verifique los permisos del servidor.');
    }
  };

  // PROTECCIÓN DE RUTA A NIVEL DE RENDERIZADO:
  // Si el usuario no es administrador, se bloquea la vista completamente.
  if (!userData || userData.rol !== 'administrador') {
    return (
      <div className="access-denied" style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>🚫 Acceso denegado</h2>
        <p>Esta sección es exclusiva para el personal con rol de administrador.</p>
        <Link to="/dashboard" className="btn-secondary">Volver al Panel Principal</Link>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div className="main-content">
        <TopBar user={userData.nombre} rol={userData.rol} />
        
        <div className="content-wrapper">
          {/* Barra de herramientas: Creación y Búsqueda */}
          <div className="action-bar">
            <Link to="/usuarios/nuevo" className="btn-primary">➕ Agregar Usuario</Link>
            <div className="filters">
              <input 
                type="text" 
                placeholder="🔍 Buscar por nombre..." 
                id="searchInput" 
                className="form-control"
              />
            </div>
          </div>

          {/* Feedback visual de carga y errores */}
          {loading && <div className="loading-spinner">Sincronizando con la base de datos...</div>}
          {error && <div className="alert alert-danger">{error}</div>}
          
          {/* Tabla de Datos Principal */}
          {!loading && !error && (
            <div className="data-table">
              <table className="table-techpos">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Usuario</th>
                    <th>Rol</th>
                    <th>Especialidad</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.length > 0 ? (
                    usuarios.map(u => (
                      <tr key={u.idUsuario}>
                        <td>{u.idUsuario}</td>
                        <td><strong>{u.nombre}</strong></td>
                        <td>{u.usuario}</td>
                        <td>
                          {/* Badge dinámico según el rol */}
                          <span className={`role-badge role-${u.rol.toLowerCase()}`}>
                            {u.rol.toUpperCase()}
                          </span>
                        </td>
                        <td>{u.especialidad || '—'}</td>
                        <td>
                          {u.activo ? (
                            <span className="status-active">✅ Activo</span>
                          ) : (
                            <span className="status-inactive">❌ Inactivo</span>
                          )}
                        </td>
                        <td className="table-actions">
                          <Link to={`/usuarios/editar/${u.idUsuario}`} className="btn-edit">
                            Editar
                          </Link>
                          <button 
                            onClick={() => handleDelete(u.idUsuario)} 
                            className="btn-danger"
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>
                        No hay personal registrado en el sistema.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UsuariosLista;