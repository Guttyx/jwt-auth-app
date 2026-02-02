/**
 * Controlador para el endpoint protegido /hello
 */
const hello = (req, res) => {
    try {
      // req.user está disponible gracias al middleware authMiddleware
      res.status(200).json({
        success: true,
        message: 'Hola Mundo',
        data: {
          user: req.user,
          timestamp: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('Error en hello:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: error.message
      });
    }
  };
  
  module.exports = {
    hello
  };