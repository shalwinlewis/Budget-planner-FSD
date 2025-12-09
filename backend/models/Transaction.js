const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true,
    },
    type: {
        type: String,
        enum: ['income', 'expense'],
        required: [true, 'Please specify transaction type'],
    },
    amount: {
        type: Number,
        required: [true, 'Please provide an amount'],
        min: [0, 'Amount must be positive'],
    },
    category: {
        type: String,
        required: [true, 'Please provide a category'],
        uppercase: true,
    },
    date: {
        type: Date,
        required: [true, 'Please provide a date'],
        default: Date.now,
    },
    description: {
        type: String,
        required: [true, 'Please provide a description'],
        trim: true,
    },
    autoCategoryConfidence: {
        type: Number,
        min: 0,
        max: 100,
        default: 0,
    },
    groupId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SharedGroup',
        default: null,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Indexes for performance
transactionSchema.index({ userId: 1, date: -1 });
transactionSchema.index({ category: 1 });
transactionSchema.index({ groupId: 1 });

// Static method to get total by category
transactionSchema.statics.getTotalByCategory = async function (userId, month) {
    const startDate = new Date(month + '-01');
    const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0);

    return await this.aggregate([
        {
            $match: {
                userId: mongoose.Types.ObjectId(userId),
                date: { $gte: startDate, $lte: endDate },
            },
        },
        {
            $group: {
                _id: { category: '$category', type: '$type' },
                total: { $sum: '$amount' },
            },
        },
    ]);
};

module.exports = mongoose.model('Transaction', transactionSchema);
