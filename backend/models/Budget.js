const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true,
    },
    category: {
        type: String,
        required: [true, 'Please provide a category'],
        uppercase: true,
    },
    limit: {
        type: Number,
        required: [true, 'Please provide a budget limit'],
        min: [0, 'Limit must be positive'],
    },
    month: {
        type: String,
        required: [true, 'Please provide a month (YYYY-MM format)'],
        match: [/^\d{4}-\d{2}$/, 'Month must be in YYYY-MM format'],
    },
    spent: {
        type: Number,
        default: 0,
        min: 0,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Compound index for unique budget per user, category, and month
budgetSchema.index({ userId: 1, category: 1, month: 1 }, { unique: true });

// Method to check if over budget
budgetSchema.methods.isOverBudget = function () {
    return this.spent > this.limit;
};

// Method to get remaining amount
budgetSchema.methods.getRemainingAmount = function () {
    return Math.max(0, this.limit - this.spent);
};

// Method to get usage percentage
budgetSchema.methods.getUsagePercentage = function () {
    return Math.min(100, (this.spent / this.limit) * 100);
};

module.exports = mongoose.model('Budget', budgetSchema);
