const express = require('express');
const router = express.Router();

const { register, login } = require('../controllers/authcontrollers');

// Patient Registration
router.post('/register', register);

// Patient Login
router.post('/login', login);

// Health Check
router.get('/health', (req, res) => {
    res.json({
        status: 'OK'
    });
});

module.exports = router;