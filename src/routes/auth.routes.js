const express = require('express')
const router = express.Router();
const {registerController, loginController, userController, logoutController } = require('../controllers/auth.controller')

router.post('/register', registerController)

router.post('/login', loginController)

router.get('/user', userController)

router.get('/logout', logoutController)

module.exports = router;