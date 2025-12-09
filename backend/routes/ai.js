const express = require('express');
const router = express.Router();
const {
    getSummary,
    getSuggestions,
    categorize,
    getAlerts,
} = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.get('/summary', protect, getSummary);
router.get('/suggestions', protect, getSuggestions);
router.get('/categorize', protect, categorize);
router.get('/alerts', protect, getAlerts);

module.exports = router;
