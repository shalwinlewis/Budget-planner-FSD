const express = require('express');
const router = express.Router();
const {
    createBudget,
    getBudgets,
    updateBudget,
    deleteBudget,
    getWarnings,
} = require('../controllers/budgetController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createBudget);
router.get('/', protect, getBudgets);
router.get('/warnings', protect, getWarnings);
router.put('/:id', protect, updateBudget);
router.delete('/:id', protect, deleteBudget);

module.exports = router;
