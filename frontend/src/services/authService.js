import axios from '../api/axios';

/**
 * Servicio de autenticación
 * Maneja todas las llamadas al backend relacionadas con auth
 */
const authService = {
  /**
   * Registrar un nuevo usuario
   */
  signup: async (userData) => {
    try {
      const response = await axios.post('/auth/signup', userData);
      
      if (response.data.success && response.data.data.token) {
        // Guardar token y usuario en localStorage
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error de conexión' };
    }
  },

  /**
   * Iniciar sesión
   */
  login: async (credentials) => {
    try {
      const response = await axios.post('/auth/login', credentials);
      
      if (response.data.success && response.data.data.token) {
        // Guardar token y usuario en localStorage
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error de conexión' };
    }
  },

  /**
   * Cerrar sesión
   */
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  /**
   * Obtener usuario actual del localStorage
   */
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  /**
   * Verificar si hay un usuario logueado
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  /**
   * Obtener el token actual
   */
  getToken: () => {
    return localStorage.getItem('token');
  },

  /**
   * Llamar al endpoint protegido /hello
   */
  getHello: async () => {
    try {
      const response = await axios.get('/protected/hello');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error de conexión' };
    }
  }
};

export default authService;