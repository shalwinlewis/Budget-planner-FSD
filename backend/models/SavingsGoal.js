const mongoose = require('mongoose');

const savingsGoalSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true,
    },
    title: {
        type: String,
        required: [true, 'Please provide a goal title'],
        trim: true,
    },
    targetAmount: {
        type: Number,
        required: [true, 'Please provide a target amount'],
        min: [0, 'Target amount must be positive'],
    },
    currentAmount: {
        type: Number,
        default: 0,
        min: [0, 'Current amount cannot be negative'],
    },
    deadline: {
        type: Date,
        required: [true, 'Please provide a deadline'],
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Virtual for progress percentage
savingsGoalSchema.virtual('progressPercentage').get(function () {
    return Math.min(100, (this.currentAmount / this.targetAmount) * 100);
});

// Virtual for days remaining
savingsGoalSchema.virtual('daysRemaining').get(function () {
    const today = new Date();
    const deadline = new Date(this.deadline);
    const diffTime = deadline - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
});

// Method to check if completed
savingsGoalSchema.methods.isCompleted = function () {
    return this.currentAmount >= this.targetAmount;
};

// Ensure virtuals are included in JSON
savingsGoalSchema.set('toJSON', { virtuals: true });
savingsGoalSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('SavingsGoal', savingsGoalSchema);
