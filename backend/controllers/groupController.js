const SharedGroup = require('../models/SharedGroup');
const Transaction = require('../models/Transaction');

// @desc    Create group
// @route   POST /api/groups
// @access  Private
exports.createGroup = async (req, res) => {
    try {
        const { groupName } = req.body;

        const group = await SharedGroup.create({
            groupName,
            members: [req.user.id],
            createdBy: req.user.id,
            admin: req.user.id,
        });

        res.status(201).json({
            success: true,
            group,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Join group
// @route   POST /api/groups/:id/join
// @access  Private
exports.joinGroup = async (req, res) => {
    try {
        const group = await SharedGroup.findById(req.params.id);

        if (!group) {
            return res.status(404).json({ success: false, message: 'Group not found' });
        }

        if (group.isMember(req.user.id)) {
            return res.status(400).json({ success: false, message: 'Already a member' });
        }

        group.addMember(req.user.id);
        await group.save();

        res.json({
            success: true,
            group,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get group details
// @route   GET /api/groups/:id
// @access  Private
exports.getGroup = async (req, res) => {
    try {
        const group = await SharedGroup.findById(req.params.id).populate('members', 'name email');

        if (!group) {
            return res.status(404).json({ success: false, message: 'Group not found' });
        }

        if (!group.isMember(req.user.id)) {
            return res.status(403).json({ success: false, message: 'Not a member of this group' });
        }

        res.json({
            success: true,
            group,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get user's groups
// @route   GET /api/groups
// @access  Private
exports.getUserGroups = async (req, res) => {
    try {
        const groups = await SharedGroup.find({
            members: req.user.id,
        }).populate('members', 'name email');

        res.json({
            success: true,
            count: groups.length,
            groups,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get group transactions
// @route   GET /api/groups/:id/transactions
// @access  Private
exports.getGroupTransactions = async (req, res) => {
    try {
        const group = await SharedGroup.findById(req.params.id);

        if (!group) {
            return res.status(404).json({ success: false, message: 'Group not found' });
        }

        if (!group.isMember(req.user.id)) {
            return res.status(403).json({ success: false, message: 'Not a member of this group' });
        }

        const transactions = await Transaction.find({
            groupId: req.params.id,
        })
            .populate('userId', 'name')
            .sort({ date: -1 });

        res.json({
            success: true,
            count: transactions.length,
            transactions,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Leave group
// @route   DELETE /api/groups/:id/leave
// @access  Private
exports.leaveGroup = async (req, res) => {
    try {
        const group = await SharedGroup.findById(req.params.id);

        if (!group) {
            return res.status(404).json({ success: false, message: 'Group not found' });
        }

        if (!group.isMember(req.user.id)) {
            return res.status(400).json({ success: false, message: 'Not a member of this group' });
        }

        if (group.isAdmin(req.user.id)) {
            return res.status(400).json({
                success: false,
                message: 'Admin cannot leave. Transfer admin rights first or delete the group.',
            });
        }

        group.removeMember(req.user.id);
        await group.save();

        res.json({
            success: true,
            message: 'Left group successfully',
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
