/**
 * Capa de Servicios de Comunicación (API Client).
 * 
 * Centraliza todas las peticiones HTTP hacia el backend de Spring Boot utilizando Axios.
 * Configura la persistencia de sesiones mediante cookies de seguridad y define 
 * los métodos para la gestión de autenticación y administración de usuarios.
 * 
 * @author Danid Vallejos
 * @version 1.1
 */
import axios from 'axios';

// URL base del backend en entorno de desarrollo
const API_BASE = 'http://localhost:8080/api';

/**
 * Configuración de instancia global de Axios.
 * 
 * withCredentials: true es CRUCIAL para que el navegador guarde y envíe 
 * la cookie JSESSIONID generada por Spring Security, permitiendo mantener
 * la sesión activa entre peticiones.
 */
const api = axios.create({
    baseURL: API_BASE,
    withCredentials: true, 
    headers: {
        'Content-Type': 'application/json'
    }
});

// --- SERVICIOS DE AUTENTICACIÓN ---

/**
 * Inicia sesión en el sistema.
 * @param {string} username Nombre de usuario.
 * @param {string} password Contraseña.
 * @returns {Promise} Datos del perfil del usuario autenticado.
 */
export const login = async (username, password) => {
    // Envío de credenciales al endpoint de AuthRestController del backend
    const response = await api.post('/auth/login', { username, password });
    return response.data; 
};

/**
 * Finaliza la sesión actual y destruye la cookie en el servidor.
 */
export const logout = async () => {
    const response = await api.post('/auth/logout');
    return response.data;
};

// --- SERVICIOS DE USUARIOS (Requieren privilegios de administrador) ---

/**
 * Obtiene la lista completa de usuarios desde la base de datos.
 */
export const getUsuarios = async () => {
    const response = await api.get('/usuarios');
    return response.data;
};

/**
 * Registra un nuevo usuario en el sistema.
 * @param {Object} usuario Objeto con la información del nuevo registro.
 */
export const createUsuario = async (usuario) => {
    const response = await api.post('/usuarios', usuario);
    return response.data;
};

/**
 * Actualiza la información de un usuario existente.
 * 
 * Se utiliza el método POST para coincidir con la lógica del controlador
 * que unifica creación y edición mediante la presencia del ID.
 * 
 * @param {number} id Identificador único del usuario.
 * @param {Object} usuario Objeto con los datos actualizados.
 */
export const updateUsuario = async (id, usuario) => {
    // Inyecta el idUsuario para que el backend reconozca la operación como edición
    const dataConId = { ...usuario, idUsuario: id };
    const response = await api.post('/usuarios', dataConId);
    return response.data;
};

/**
 * Elimina un usuario de forma permanente basándose en su ID.
 */
export const deleteUsuario = async (id) => {
    const response = await api.delete(`/usuarios/${id}`);
    return response.data;
};

export default api;