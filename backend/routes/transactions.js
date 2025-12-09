const express = require('express');
const router = express.Router();
const {
    addTransaction,
    getTransactions,
    updateTransaction,
    deleteTransaction,
    getAnalytics,
} = require('../controllers/transactionController');
const { protect } = require('../middleware/auth');

router.post('/add', protect, addTransaction);
router.get('/', protect, getTransactions);
router.get('/analytics', protect, getAnalytics);
router.put('/:id', protect, updateTransaction);
router.delete('/:id', protect, deleteTransaction);

module.exports = router;
