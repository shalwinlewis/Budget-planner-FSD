const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');
const AIEngine = require('../utils/aiEngine');

// @desc    Add transaction
// @route   POST /api/transactions/add
// @access  Private
exports.addTransaction = async (req, res) => {
    try {
        const { type, amount, description, date, category, groupId } = req.body;

        // AI auto-categorization if category not provided
        let finalCategory = category;
        let confidence = 100;

        if (!category || category === 'AUTO') {
            const aiResult = await AIEngine.categorizeTransaction(description, req.user.id);
            finalCategory = aiResult.category;
            confidence = aiResult.confidence;
        }

        // Create transaction
        const transaction = await Transaction.create({
            userId: req.user.id,
            type,
            amount,
            category: finalCategory,
            description,
            date: date || Date.now(),
            autoCategoryConfidence: confidence,
            groupId: groupId || null,
        });

        // Update budget if expense
        if (type === 'expense') {
            const month = new Date(transaction.date).toISOString().slice(0, 7);

            const budget = await Budget.findOne({
                userId: req.user.id,
                category: finalCategory,
                month,
            });

            if (budget) {
                budget.spent += amount;
                await budget.save();

                // Check for warnings
                const usagePercentage = budget.getUsagePercentage();
                let budgetWarning = null;

                if (budget.isOverBudget()) {
                    budgetWarning = {
                        type: 'over_budget',
                        message: `You've exceeded your ${finalCategory} budget by $${(budget.spent - budget.limit).toFixed(2)}`,
                    };
                } else if (usagePercentage >= 80) {
                    budgetWarning = {
                        type: 'approaching_limit',
                        message: `You've used ${usagePercentage.toFixed(0)}% of your ${finalCategory} budget`,
                    };
                }

                return res.status(201).json({
                    success: true,
                    transaction,
                    budgetWarning,
                });
            }
        }

        res.status(201).json({
            success: true,
            transaction,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get user transactions
// @route   GET /api/transactions
// @access  Private
exports.getTransactions = async (req, res) => {
    try {
        const { type, category, startDate, endDate, limit = 50 } = req.query;

        const query = { userId: req.user.id, groupId: null };

        if (type) query.type = type;
        if (category) query.category = category;
        if (startDate || endDate) {
            query.date = {};
            if (startDate) query.date.$gte = new Date(startDate);
            if (endDate) query.date.$lte = new Date(endDate);
        }

        const transactions = await Transaction.find(query)
            .sort({ date: -1 })
            .limit(parseInt(limit));

        res.json({
            success: true,
            count: transactions.length,
            transactions,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update transaction
// @route   PUT /api/transactions/:id
// @access  Private
exports.updateTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ success: false, message: 'Transaction not found' });
        }

        // Check ownership
        if (transaction.userId.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        const updatedTransaction = await Transaction.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            transaction: updatedTransaction,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete transaction
// @route   DELETE /api/transactions/:id
// @access  Private
exports.deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ success: false, message: 'Transaction not found' });
        }

        // Check ownership
        if (transaction.userId.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        await transaction.deleteOne();

        res.json({
            success: true,
            message: 'Transaction deleted',
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get analytics
// @route   GET /api/transactions/analytics
// @access  Private
exports.getAnalytics = async (req, res) => {
    try {
        const { month } = req.query;
        const targetMonth = month || new Date().toISOString().slice(0, 7);

        const startDate = new Date(targetMonth + '-01');
        const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0);

        const transactions = await Transaction.find({
            userId: req.user.id,
            date: { $gte: startDate, $lte: endDate },
        });

        let totalIncome = 0;
        let totalExpense = 0;
        const categoryBreakdown = {};

        transactions.forEach((t) => {
            if (t.type === 'income') {
                totalIncome += t.amount;
            } else {
                totalExpense += t.amount;
                categoryBreakdown[t.category] = (categoryBreakdown[t.category] || 0) + t.amount;
            }
        });

        res.json({
            success: true,
            analytics: {
                month: targetMonth,
                totalIncome,
                totalExpense,
                netSavings: totalIncome - totalExpense,
                categoryBreakdown,
                transactionCount: transactions.length,
            },
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
