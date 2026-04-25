const express = require('express');
const router = express.Router();

// ✅ IMPORT HERE
const userController = require('../controllers/userController');
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');

// ✅ USE HERE
router.get('/', auth, role('admin'), userController.getUsers);

module.exports = router;