const express = require('express');
const router = express.Router();
const {
    createGroup,
    joinGroup,
    getGroup,
    getUserGroups,
    getGroupTransactions,
    leaveGroup,
} = require('../controllers/groupController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createGroup);
router.get('/', protect, getUserGroups);
router.get('/:id', protect, getGroup);
router.post('/:id/join', protect, joinGroup);
router.get('/:id/transactions', protect, getGroupTransactions);
router.delete('/:id/leave', protect, leaveGroup);

module.exports = router;
