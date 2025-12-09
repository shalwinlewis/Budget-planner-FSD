const express = require('express');
const router = express.Router();
const {
    getAllUsers,
    getAllTransactions,
    blockUser,
    deleteUser,
    getAnalytics,
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

router.get('/users', protect, admin, getAllUsers);
router.get('/transactions', protect, admin, getAllTransactions);
router.put('/users/:id/block', protect, admin, blockUser);
router.delete('/users/:id', protect, admin, deleteUser);
router.get('/analytics', protect, admin, getAnalytics);

module.exports = router;
