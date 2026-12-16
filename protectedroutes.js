const express = require('express');
const router = express.Router();

router.get('/profile', (req, res) => {
res.json({
message: 'Profile API working successfully',
user: {
name: 'Test Patient',
email: 'test@gmail.com'
}
});
});

module.exports = router;