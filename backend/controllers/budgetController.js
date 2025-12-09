const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');

// @desc    Create budget
// @route   POST /api/budgets
// @access  Private
exports.createBudget = async (req, res) => {
    try {
        const { category, limit, month } = req.body;

        // Check if budget already exists
        const existingBudget = await Budget.findOne({
            userId: req.user.id,
            category,
            month,
        });

        if (existingBudget) {
            return res.status(400).json({
                success: false,
                message: 'Budget already exists for this category and month',
            });
        }

        const budget = await Budget.create({
            userId: req.user.id,
            category,
            limit,
            month,
        });

        res.status(201).json({
            success: true,
            budget,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get user budgets
// @route   GET /api/budgets
// @access  Private
exports.getBudgets = async (req, res) => {
    try {
        const { month } = req.query;
        const targetMonth = month || new Date().toISOString().slice(0, 7);

        const budgets = await Budget.find({
            userId: req.user.id,
            month: targetMonth,
        });

        // Calculate spent for each budget
        for (const budget of budgets) {
            const startDate = new Date(budget.month + '-01');
            const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0);

            const transactions = await Transaction.find({
                userId: req.user.id,
                type: 'expense',
                category: budget.category,
                date: { $gte: startDate, $lte: endDate },
            });

            budget.spent = transactions.reduce((sum, t) => sum + t.amount, 0);
            await budget.save();
        }

        res.json({
            success: true,
            count: budgets.length,
            budgets,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update budget
// @route   PUT /api/budgets/:id
// @access  Private
exports.updateBudget = async (req, res) => {
    try {
        const budget = await Budget.findById(req.params.id);

        if (!budget) {
            return res.status(404).json({ success: false, message: 'Budget not found' });
        }

        if (budget.userId.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        const updatedBudget = await Budget.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            budget: updatedBudget,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete budget
// @route   DELETE /api/budgets/:id
// @access  Private
exports.deleteBudget = async (req, res) => {
    try {
        const budget = await Budget.findById(req.params.id);

        if (!budget) {
            return res.status(404).json({ success: false, message: 'Budget not found' });
        }

        if (budget.userId.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        await budget.deleteOne();

        res.json({
            success: true,
            message: 'Budget deleted',
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get budget warnings
// @route   GET /api/budgets/warnings
// @access  Private
exports.getWarnings = async (req, res) => {
    try {
        const currentMonth = new Date().toISOString().slice(0, 7);
        const budgets = await Budget.find({
            userId: req.user.id,
            month: currentMonth,
        });

        const warnings = [];

        for (const budget of budgets) {
            const usagePercentage = budget.getUsagePercentage();

            if (budget.isOverBudget()) {
                warnings.push({
                    category: budget.category,
                    type: 'over_budget',
                    message: `Exceeded ${budget.category} budget by $${(budget.spent - budget.limit).toFixed(2)}`,
                    severity: 'high',
                });
            } else if (usagePercentage >= 80) {
                warnings.push({
                    category: budget.category,
                    type: 'approaching_limit',
                    message: `Used ${usagePercentage.toFixed(0)}% of ${budget.category} budget`,
                    severity: 'medium',
                });
            }
        }

        res.json({
            success: true,
            warnings,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
