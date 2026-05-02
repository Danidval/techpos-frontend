/**
 * Vista de Inicio de Sesión (Login).
 * 
 * Gestiona el formulario de acceso, la validación de credenciales con el backend
 * y la persistencia inicial del perfil de usuario en el almacenamiento local.
 * 
 * @author Danid Vallejos
 * @version 1.1
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import LoginButton from '../components/LoginButton';
import ErrorMessage from '../components/ErrorMessage';
import { login } from '../services/api';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Estado para alternar visibilidad de clave
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  /**
   * Procesa el envío del formulario.
   * Realiza la petición asíncrona al servicio de autenticación.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // 1. Llamada al servicio API configurado con Axios
      const data = await login(username, password);
      
      // 2. Persistencia: Guardamos el perfil en localStorage para gestionar sesiones en el frontend
      localStorage.setItem('user', JSON.stringify(data));
      
      // 3. Navegación: Redirección al panel principal tras éxito
      navigate('/dashboard');
    } catch (err) {
      // 4. Manejo de errores basado en la respuesta del backend
      if (err.response) {
        setError(err.response.data.error || 'Credenciales inválidas');
      } else if (err.request) {
        setError('No se pudo conectar con el servidor. Verifique que el backend esté encendido.');
      } else {
        setError('Ocurrió un error inesperado');
      }
    } finally {
      setLoading(false);
    }
  };

  /**
   * Alterna el estado de visibilidad de la contraseña.
   */
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <div className="logo-icon">🔧</div>
        <h1>TechPOS</h1>
        <p>Sistema de Gestión de Reparaciones Técnicas</p>
      </div>

      <div className="login-body">
        <form onSubmit={handleSubmit}>
          {/* Campo de usuario estándar */}
          <InputField
            label="Usuario"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Ingrese su usuario"
            required
          />

          {/* Campo de contraseña con funcionalidad de "Ojo" para visibilidad */}
          <div className="password-wrapper" style={{ position: 'relative' }}>
            <InputField
              label="Contraseña"
              type={showPassword ? "text" : "password"} // Cambio dinámico de tipo
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingrese su contraseña"
              required
            />
            {/* Ícono de ojo posicionado sobre el input */}
            <button
              type="button"
              onClick={togglePasswordVisibility}
              style={{
                position: 'absolute',
                right: '10px',
                top: '38px', // Ajusta según el padding de tu CSS
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1.2rem'
              }}
              title={showPassword ? "Ocultar" : "Mostrar"}
            >
              {showPassword ? '👁️‍🗨️' : '👁️'}
            </button>
          </div>

          <ErrorMessage message={error} type="error" />
          
          <LoginButton loading={loading}>🔐 Iniciar Sesión</LoginButton>
        </form>

        {/* Caja de ayuda para el evaluador o personal de soporte */}
        <div className="credentials-box">
          <h4>📋 Credenciales de prueba</h4>
          <div className="credentials-grid">
            <div className="credential-item"><strong>👑 Admin</strong> admin / 123</div>
            <div className="credential-item"><strong>🔧 Técnico</strong> carlos / 123</div>
            <div className="credential-item"><strong>📞 Recepcionista</strong> laura / 123</div>
            <div className="credential-item"><strong>📦 Inventario</strong> inv / 123</div>
          </div>
        </div>
        
        <div className="footer-links">
          <a href="#">🔍 Consultar estado de reparación (RF-11)</a>
          <span className="separator">|</span>
          <a href="#">¿Olvidó su contraseña?</a>
        </div>
      </div>
    </div>
  );
};

export default Login;