const express = require('express');
const { hello } = require('../controllers/helloController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// GET /api/protected/hello - Ruta protegida con JWT
router.get('/hello', authMiddleware, hello);

module.exports = router;