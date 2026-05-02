/**
 * Componente UsuarioForm (Gestión de Personal).
 * 
 * Proporciona una interfaz unificada para la creación y edición de usuarios.
 * Incluye validaciones de seguridad (RegEx para contraseñas), control de acceso 
 * por rol (solo administradores) e integración con el servicio API.
 * 
 * @author Danid Vallejos
 * @version 1.1
 */
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';
import { createUsuario, updateUsuario, getUsuarios } from '../services/api';

const UsuarioForm = () => {
  const { id } = useParams(); // Si existe un ID en la URL, el modo cambia a "Edición"
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  
  // Estado inicial del formulario alineado con el modelo de la Base de Datos
  const [formData, setFormData] = useState({
    nombre: '',
    usuario: '',
    contrasena: '',
    rol: '',
    especialidad: '',
    activo: true,
  });
  
  const [confirmar, setConfirmar] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  /**
   * Validación de robustez de contraseña.
   * Exigencia técnica: Mínimo 8 caracteres, una mayúscula, una minúscula y un número.
   */
  const validarPassword = (pass) => {
    // Si estamos editando (id existe) y el campo está vacío, es válido (no se cambia la clave)
    if (!pass && id) return true; 
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d\W_]{8,}$/;
    return regex.test(pass);
  };

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUserData(JSON.parse(stored));
    
    // Si hay un ID, cargamos los datos del usuario desde el backend para poblar el formulario
    if (id) {
      const cargarDatos = async () => {
        try {
          const data = await getUsuarios();
          const user = data.find(u => u.idUsuario === parseInt(id));
          if (user) {
            setFormData({
              nombre: user.nombre,
              usuario: user.usuario,
              contrasena: '', // Por seguridad, no mostramos la contraseña actual
              rol: user.rol,
              especialidad: user.especialidad || '',
              activo: user.activo,
            });
          }
        } catch (err) {
          setError('Error al cargar los datos del usuario');
        }
      };
      cargarDatos();
    }
  }, [id]);

  /**
   * Manejador de cambios en los inputs.
   * Soporta inputs de texto, select y checkboxes (toggle).
   */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  /**
   * Procesa la persistencia de datos.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validaciones de integridad antes de enviar al servidor
    if (formData.contrasena && formData.contrasena !== confirmar) {
      setError('Las contraseñas no coinciden');
      return;
    }

    if (formData.contrasena && !validarPassword(formData.contrasena)) {
      setError('La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número.');
      return;
    }

    setLoading(true);
    try {
      if (id) {
        // Modo Edición: Actualiza registro existente
        await updateUsuario(id, formData);
      } else {
        // Modo Creación: Registra nuevo usuario
        await createUsuario(formData);
      }
      navigate('/usuarios'); // Retorno a la lista tras éxito
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al guardar los cambios';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  // CONTROL DE ACCESO FRONTAL: Solo el administrador puede ver este formulario
  if (!userData || userData.rol !== 'administrador') {
    return <div className="denied">Acceso denegado. Se requieren permisos de administrador.</div>;
  }

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div className="main-content">
        <TopBar user={userData.nombre} rol={userData.rol} />
        <div className="content-wrapper">
          <div className="form-container">
            <h2>{id ? '✏️ Editar Usuario' : '➕ Agregar Nuevo Usuario'}</h2>
            
            {error && (
              <div className="alert alert-danger" style={{ marginBottom: '20px', borderLeft: '5px solid #dc3545' }}>
                <strong>⚠️ Atención:</strong> {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nombre Completo *</label>
                <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required />
              </div>
              
              <div className="form-group">
                <label>Nombre de Usuario *</label>
                <input type="text" name="usuario" value={formData.usuario} onChange={handleChange} required />
              </div>
              
              <div className="form-grid">
                <div className="form-group">
                  <label>Contraseña {id ? '(Opcional)' : '*'}</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type={showPass ? "text" : "password"} 
                      name="contrasena" 
                      value={formData.contrasena} 
                      onChange={handleChange} 
                      required={!id}
                      placeholder="A-z, 0-9, min. 8"
                      style={{ paddingRight: '40px' }}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      {showPass ? '👁️‍🗨️' : '👁️'}
                    </button>
                  </div>
                  {!id && <small>La clave será encriptada mediante Argon2 en el servidor.</small>}
                </div>

                {/* Confirmación dinámica: Solo se pide si se está escribiendo una clave */}
                {formData.contrasena && (
                  <div className="form-group">
                    <label>Confirmar Contraseña *</label>
                    <input 
                      type={showPass ? "text" : "password"} 
                      value={confirmar} 
                      onChange={(e) => setConfirmar(e.target.value)} 
                      required 
                    />
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Rol del Sistema *</label>
                <select name="rol" value={formData.rol} onChange={handleChange} required>
                  <option value="">Seleccione un rol...</option>
                  <option value="administrador">Administrador</option>
                  <option value="tecnico">Técnico</option>
                  <option value="recepcionista">Recepcionista</option>
                  <option value="inventario">Inventario</option>
                </select>
              </div>

              {/* RENDERIZADO CONDICIONAL: Solo pide especialidad si el rol es Técnico */}
              {formData.rol === 'tecnico' && (
                <div className="form-group">
                  <label>Especialidad Técnica</label>
                  <input 
                    type="text" 
                    name="especialidad" 
                    placeholder="Ej: Microelectrónica, Redes..." 
                    value={formData.especialidad} 
                    onChange={handleChange} 
                  />
                </div>
              )}

              <div className="form-group checkbox-group">
                <label className="switch">
                  <input type="checkbox" name="activo" checked={formData.activo} onChange={handleChange} />
                  <span className="slider round"></span>
                </label>
                <span>Estado del Usuario (Activo/Inactivo)</span>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? 'Procesando...' : 'Guardar Cambios'}
                </button>
                <button type="button" className="btn-secondary" onClick={() => navigate('/usuarios')}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsuarioForm;