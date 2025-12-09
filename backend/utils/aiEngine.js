const Transaction = require('../models/Transaction');

// Category keywords for auto-categorization
const CATEGORY_KEYWORDS = {
    FOOD: ['grocery', 'restaurant', 'food', 'cafe', 'coffee', 'lunch', 'dinner', 'breakfast', 'snack', 'pizza', 'burger', 'mcdonald', 'kfc', 'subway', 'starbucks', 'dominos'],
    TRANSPORT: ['uber', 'lyft', 'taxi', 'bus', 'train', 'metro', 'gas', 'fuel', 'petrol', 'parking', 'toll', 'car', 'bike'],
    SHOPPING: ['amazon', 'flipkart', 'mall', 'shop', 'store', 'clothing', 'clothes', 'shoes', 'fashion', 'online'],
    ENTERTAINMENT: ['movie', 'cinema', 'netflix', 'spotify', 'game', 'concert', 'theater', 'entertainment', 'youtube', 'prime'],
    UTILITIES: ['electricity', 'water', 'gas', 'internet', 'phone', 'mobile', 'bill', 'utility'],
    HEALTHCARE: ['doctor', 'hospital', 'pharmacy', 'medicine', 'medical', 'health', 'clinic', 'dentist'],
    EDUCATION: ['school', 'college', 'university', 'course', 'book', 'tuition', 'education', 'learning'],
    RENT: ['rent', 'lease', 'housing', 'apartment', 'house'],
    SALARY: ['salary', 'wage', 'paycheck', 'income', 'payment'],
    INVESTMENT: ['stock', 'mutual fund', 'investment', 'dividend', 'interest'],
    OTHER: [],
};

class AIEngine {
    // Auto-categorize transaction based on description
    static async categorizeTransaction(description, userId) {
        try {
            const descLower = description.toLowerCase();

            // Step 1: Keyword matching
            const keywordMatch = this.analyzeKeywords(descLower);

            // Step 2: Historical pattern analysis
            const historyMatch = await this.analyzeHistory(userId, descLower);

            // Step 3: Calculate confidence
            const result = this.calculateConfidence(keywordMatch, historyMatch);

            return result;
        } catch (error) {
            console.error('AI Categorization Error:', error);
            return { category: 'OTHER', confidence: 0 };
        }
    }

    // Analyze keywords in description
    static analyzeKeywords(description) {
        for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
            for (const keyword of keywords) {
                if (description.includes(keyword)) {
                    return { category, confidence: 70 };
                }
            }
        }
        return { category: 'OTHER', confidence: 0 };
    }

    // Analyze user's historical transactions
    static async analyzeHistory(userId, description) {
        try {
            const userTransactions = await Transaction.find({ userId })
                .sort({ createdAt: -1 })
                .limit(100);

            // Find similar descriptions
            for (const transaction of userTransactions) {
                const similarity = this.calculateSimilarity(
                    description,
                    transaction.description.toLowerCase()
                );

                if (similarity > 0.6) {
                    return { category: transaction.category, confidence: 80 };
                }
            }

            return { category: null, confidence: 0 };
        } catch (error) {
            return { category: null, confidence: 0 };
        }
    }

    // Calculate string similarity (simple approach)
    static calculateSimilarity(str1, str2) {
        const words1 = str1.split(' ');
        const words2 = str2.split(' ');
        let matches = 0;

        for (const word1 of words1) {
            if (words2.includes(word1)) {
                matches++;
            }
        }

        return matches / Math.max(words1.length, words2.length);
    }

    // Calculate final confidence
    static calculateConfidence(keywordMatch, historyMatch) {
        // Prioritize history over keywords
        if (historyMatch.category && historyMatch.confidence > 0) {
            return historyMatch;
        }

        if (keywordMatch.category && keywordMatch.confidence > 0) {
            return keywordMatch;
        }

        return { category: 'OTHER', confidence: 0 };
    }

    // Generate monthly summary
    static async getMonthlySummary(userId, month) {
        try {
            const startDate = new Date(month + '-01');
            const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0);

            const transactions = await Transaction.find({
                userId,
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

            const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

            return {
                month,
                totalIncome,
                totalExpense,
                netSavings: totalIncome - totalExpense,
                savingsRate: savingsRate.toFixed(2),
                categoryBreakdown,
                transactionCount: transactions.length,
            };
        } catch (error) {
            throw new Error('Error generating monthly summary');
        }
    }

    // Generate savings suggestions
    static async getSavingsSuggestions(userId) {
        try {
            const currentMonth = new Date().toISOString().slice(0, 7);
            const summary = await this.getMonthlySummary(userId, currentMonth);

            const suggestions = [];

            // Analyze category spending
            const sortedCategories = Object.entries(summary.categoryBreakdown)
                .sort((a, b) => b[1] - a[1]);

            if (sortedCategories.length > 0) {
                const topCategory = sortedCategories[0];
                const potentialSavings = (topCategory[1] * 0.15).toFixed(2);

                suggestions.push({
                    type: 'reduce_spending',
                    category: topCategory[0],
                    message: `Reduce ${topCategory[0]} spending by 15% to save $${potentialSavings}/month`,
                    impact: potentialSavings,
                });
            }

            // Savings rate suggestion
            if (summary.savingsRate < 20) {
                suggestions.push({
                    type: 'increase_savings',
                    message: `Your savings rate is ${summary.savingsRate}%. Aim for at least 20% to build financial security.`,
                    impact: 'high',
                });
            }

            // Positive feedback
            if (summary.savingsRate > 30) {
                suggestions.push({
                    type: 'positive',
                    message: `Excellent! You're saving ${summary.savingsRate}% of your income. Keep it up!`,
                    impact: 'positive',
                });
            }

            return suggestions;
        } catch (error) {
            throw new Error('Error generating suggestions');
        }
    }

    // Detect spending anomalies
    static async getSpendingAlerts(userId) {
        try {
            const alerts = [];
            const currentMonth = new Date().toISOString().slice(0, 7);

            // Get current and previous month data
            const currentSummary = await this.getMonthlySummary(userId, currentMonth);

            const prevDate = new Date();
            prevDate.setMonth(prevDate.getMonth() - 1);
            const prevMonth = prevDate.toISOString().slice(0, 7);
            const prevSummary = await this.getMonthlySummary(userId, prevMonth);

            // Compare spending
            if (currentSummary.totalExpense > prevSummary.totalExpense * 1.3) {
                alerts.push({
                    type: 'high_spending',
                    message: `Your spending is 30% higher than last month ($${currentSummary.totalExpense} vs $${prevSummary.totalExpense})`,
                    severity: 'warning',
                });
            }

            // Check for unusual transactions (very high amounts)
            const recentTransactions = await Transaction.find({ userId })
                .sort({ createdAt: -1 })
                .limit(50);

            const avgAmount = recentTransactions.reduce((sum, t) => sum + t.amount, 0) / recentTransactions.length;

            recentTransactions.slice(0, 5).forEach((t) => {
                if (t.amount > avgAmount * 3 && t.type === 'expense') {
                    alerts.push({
                        type: 'unusual_transaction',
                        message: `Unusual large expense: $${t.amount} for ${t.description}`,
                        severity: 'info',
                    });
                }
            });

            return alerts;
        } catch (error) {
            throw new Error('Error detecting anomalies');
        }
    }
}

module.exports = AIEngine;
