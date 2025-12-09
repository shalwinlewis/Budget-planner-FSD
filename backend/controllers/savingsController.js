const SavingsGoal = require('../models/SavingsGoal');

// @desc    Create savings goal
// @route   POST /api/goals
// @access  Private
exports.createGoal = async (req, res) => {
    try {
        const { title, targetAmount, deadline } = req.body;

        const goal = await SavingsGoal.create({
            userId: req.user.id,
            title,
            targetAmount,
            deadline,
        });

        res.status(201).json({
            success: true,
            goal,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get user goals
// @route   GET /api/goals
// @access  Private
exports.getGoals = async (req, res) => {
    try {
        const goals = await SavingsGoal.find({ userId: req.user.id }).sort({ createdAt: -1 });

        res.json({
            success: true,
            count: goals.length,
            goals,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update goal progress
// @route   PUT /api/goals/:id
// @access  Private
exports.updateGoal = async (req, res) => {
    try {
        const goal = await SavingsGoal.findById(req.params.id);

        if (!goal) {
            return res.status(404).json({ success: false, message: 'Goal not found' });
        }

        if (goal.userId.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        const updatedGoal = await SavingsGoal.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            goal: updatedGoal,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete goal
// @route   DELETE /api/goals/:id
// @access  Private
exports.deleteGoal = async (req, res) => {
    try {
        const goal = await SavingsGoal.findById(req.params.id);

        if (!goal) {
            return res.status(404).json({ success: false, message: 'Goal not found' });
        }

        if (goal.userId.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        await goal.deleteOne();

        res.json({
            success: true,
            message: 'Goal deleted',
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
