const AIEngine = require('../utils/aiEngine');

// @desc    Get monthly summary
// @route   GET /api/ai/summary
// @access  Private
exports.getSummary = async (req, res) => {
    try {
        const { month } = req.query;
        const targetMonth = month || new Date().toISOString().slice(0, 7);

        const summary = await AIEngine.getMonthlySummary(req.user.id, targetMonth);

        res.json({
            success: true,
            summary,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get savings suggestions
// @route   GET /api/ai/suggestions
// @access  Private
exports.getSuggestions = async (req, res) => {
    try {
        const suggestions = await AIEngine.getSavingsSuggestions(req.user.id);

        res.json({
            success: true,
            suggestions,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get category suggestion
// @route   GET /api/ai/categorize
// @access  Private
exports.categorize = async (req, res) => {
    try {
        const { description } = req.query;

        if (!description) {
            return res.status(400).json({ success: false, message: 'Description required' });
        }

        const result = await AIEngine.categorizeTransaction(description, req.user.id);

        res.json({
            success: true,
            category: result.category,
            confidence: result.confidence,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get spending alerts
// @route   GET /api/ai/alerts
// @access  Private
exports.getAlerts = async (req, res) => {
    try {
        const alerts = await AIEngine.getSpendingAlerts(req.user.id);

        res.json({
            success: true,
            alerts,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
