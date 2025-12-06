const express = require('express');
const router = express.Router();
const { getUserProfile, addUserHistory } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.route('/profile').get(protect, getUserProfile);
router.route('/history').post(protect, addUserHistory);

module.exports = router;
