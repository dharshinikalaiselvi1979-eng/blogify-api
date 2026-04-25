const express = require('express');
const router = express.Router();

// ✅ IMPORT HERE
const authController = require('../controllers/authController');

// ✅ USE HERE
router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;