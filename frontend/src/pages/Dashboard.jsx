import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = ['#0ea5e9', '#d946ef', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

export default function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [analytics, setAnalytics] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [budgets, setBudgets] = useState([]);
    const [goals, setGoals] = useState([]);
    const [aiSuggestions, setAiSuggestions] = useState([]);
    const [newTransaction, setNewTransaction] = useState({
        type: 'expense',
        amount: '',
        description: '',
        category: 'AUTO',
        date: new Date().toISOString().split('T')[0],
    });
    const [filter, setFilter] = useState('all'); // 'all', 'income', 'expense'

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [analyticsData, transactionsData, budgetsData, goalsData, aiData] = await Promise.all([
                api.get('/transactions/analytics'),
                api.get('/transactions?limit=50'),
                api.get('/budgets'),
                api.get('/goals'),
                api.get('/ai/suggestions'),
            ]);

            setAnalytics(analyticsData.analytics);
            setTransactions(transactionsData.transactions);
            setBudgets(budgetsData.budgets);
            setGoals(goalsData.goals);
            setAiSuggestions(aiData.suggestions);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTransaction = async (e) => {
        e.preventDefault();
        try {
            await api.post('/transactions/add', {
                ...newTransaction,
                amount: parseFloat(newTransaction.amount),
            });
            setNewTransaction({
                type: 'expense',
                amount: '',
                description: '',
                category: 'AUTO',
                date: new Date().toISOString().split('T')[0],
            });
            fetchDashboardData();
        } catch (error) {
            console.error('Error adding transaction:', error);
        }
    };

    const handleDeleteTransaction = async (transactionId) => {
        if (window.confirm('Are you sure you want to delete this transaction?')) {
            try {
                await api.delete(`/transactions/${transactionId}`);
                fetchDashboardData();
            } catch (error) {
                console.error('Error deleting transaction:', error);
                alert('Failed to delete transaction');
            }
        }
    };


    if (loading) {
        return (
            <div style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #6366f1 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div style={{
                    width: '64px',
                    height: '64px',
                    border: '4px solid rgba(255,255,255,0.3)',
                    borderTop: '4px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                }}></div>
            </div>
        );
    }


    // Combine income and expense data by category
    const categoryData = [];

    if (analytics?.categoryBreakdown) {
        // Add expense categories
        Object.entries(analytics.categoryBreakdown).forEach(([name, value]) => {
            categoryData.push({ name: `${name} (Expense)`, value, type: 'expense' });
        });
    }

    // Add income categories from transactions
    const incomeByCategory = {};
    transactions.filter(t => t.type === 'income').forEach(t => {
        const category = t.category || 'INCOME';
        incomeByCategory[category] = (incomeByCategory[category] || 0) + t.amount;
    });

    Object.entries(incomeByCategory).forEach(([name, value]) => {
        categoryData.push({ name: `${name} (Income)`, value, type: 'income' });
    });


    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #6366f1 100%)',
            padding: '20px',
            overflow: 'auto'
        }}>
            {/* Main Container - White Card */}
            <div style={{
                background: 'white',
                borderRadius: '20px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '24px'
            }}>
                {/* Header */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '20px',
                    paddingBottom: '16px',
                    borderBottom: '2px solid #f3f4f6'
                }}>
                    <div>
                        <h1 style={{
                            fontSize: '28px',
                            fontWeight: 'bold',
                            background: 'linear-gradient(to right, #4f46e5, #a855f7)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            marginBottom: '4px'
                        }}>
                            💰 Budget Planner
                        </h1>
                        <p style={{ color: '#6b7280', fontSize: '14px' }}>Welcome back, {user?.name}!</p>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        {user?.role === 'admin' && (
                            <button
                                onClick={() => navigate('/admin')}
                                style={{
                                    padding: '8px 16px',
                                    background: 'white',
                                    border: '2px solid #4f46e5',
                                    color: '#4f46e5',
                                    borderRadius: '8px',
                                    fontWeight: 'bold',
                                    fontSize: '14px',
                                    cursor: 'pointer'
                                }}
                            >
                                Admin
                            </button>
                        )}
                        <button
                            onClick={logout}
                            style={{
                                padding: '8px 16px',
                                background: 'linear-gradient(to right, #4f46e5, #a855f7)',
                                border: 'none',
                                color: 'white',
                                borderRadius: '8px',
                                fontWeight: 'bold',
                                fontSize: '14px',
                                cursor: 'pointer'
                            }}
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
                    <div
                        onClick={() => setFilter(filter === 'income' ? 'all' : 'income')}
                        style={{
                            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                            padding: '16px',
                            borderRadius: '12px',
                            color: 'white',
                            cursor: 'pointer',
                            transform: filter === 'income' ? 'scale(1.02)' : 'scale(1)',
                            transition: 'transform 0.2s',
                            border: filter === 'income' ? '3px solid #065f46' : 'none'
                        }}>
                        <h3 style={{ fontSize: '12px', fontWeight: '600', opacity: 0.9, marginBottom: '8px' }}>
                            Income {filter === 'income' && '✓'}
                        </h3>
                        <p style={{ fontSize: '24px', fontWeight: 'bold' }}>
                            {user?.currency}{analytics?.totalIncome?.toFixed(2) || '0.00'}
                        </p>
                    </div>
                    <div
                        onClick={() => setFilter(filter === 'expense' ? 'all' : 'expense')}
                        style={{
                            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                            padding: '16px',
                            borderRadius: '12px',
                            color: 'white',
                            cursor: 'pointer',
                            transform: filter === 'expense' ? 'scale(1.02)' : 'scale(1)',
                            transition: 'transform 0.2s',
                            border: filter === 'expense' ? '3px solid #991b1b' : 'none'
                        }}>
                        <h3 style={{ fontSize: '12px', fontWeight: '600', opacity: 0.9, marginBottom: '8px' }}>
                            Expenses {filter === 'expense' && '✓'}
                        </h3>
                        <p style={{ fontSize: '24px', fontWeight: 'bold' }}>
                            {user?.currency}{analytics?.totalExpense?.toFixed(2) || '0.00'}
                        </p>
                    </div>
                    <div style={{
                        background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
                        padding: '16px',
                        borderRadius: '12px',
                        color: 'white'
                    }}>
                        <h3 style={{ fontSize: '12px', fontWeight: '600', opacity: 0.9, marginBottom: '8px' }}>Balance</h3>
                        <p style={{ fontSize: '24px', fontWeight: 'bold' }}>
                            {user?.currency}{analytics?.netSavings?.toFixed(2) || '0.00'}
                        </p>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '16px', marginBottom: '16px' }}>
                    {/* Add Transaction Form */}
                    <div style={{
                        background: '#f9fafb',
                        padding: '16px',
                        borderRadius: '12px',
                        border: '1px solid #e5e7eb'
                    }}>
                        <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px', color: '#1f2937' }}>
                            Add Transaction
                        </h2>
                        <form onSubmit={handleAddTransaction} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button
                                    type="button"
                                    onClick={() => setNewTransaction({ ...newTransaction, type: 'income' })}
                                    style={{
                                        flex: 1,
                                        padding: '8px',
                                        background: newTransaction.type === 'income' ? 'linear-gradient(to right, #4f46e5, #a855f7)' : '#e5e7eb',
                                        color: newTransaction.type === 'income' ? 'white' : '#6b7280',
                                        border: 'none',
                                        borderRadius: '8px',
                                        fontSize: '13px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Income
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setNewTransaction({ ...newTransaction, type: 'expense' })}
                                    style={{
                                        flex: 1,
                                        padding: '8px',
                                        background: newTransaction.type === 'expense' ? 'linear-gradient(to right, #4f46e5, #a855f7)' : '#e5e7eb',
                                        color: newTransaction.type === 'expense' ? 'white' : '#6b7280',
                                        border: 'none',
                                        borderRadius: '8px',
                                        fontSize: '13px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Expense
                                </button>
                            </div>
                            <input
                                type="text"
                                value={newTransaction.description}
                                onChange={(e) => setNewTransaction({ ...newTransaction, description: e.target.value })}
                                style={{
                                    padding: '10px',
                                    background: 'white',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    outline: 'none'
                                }}
                                placeholder="Description"
                                required
                            />
                            <input
                                type="number"
                                step="0.01"
                                value={newTransaction.amount}
                                onChange={(e) => setNewTransaction({ ...newTransaction, amount: e.target.value })}
                                style={{
                                    padding: '10px',
                                    background: 'white',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    outline: 'none'
                                }}
                                placeholder="Amount"
                                required
                            />
                            <input
                                type="date"
                                value={newTransaction.date}
                                onChange={(e) => setNewTransaction({ ...newTransaction, date: e.target.value })}
                                style={{
                                    padding: '10px',
                                    background: 'white',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    outline: 'none'
                                }}
                                required
                            />
                            <button
                                type="submit"
                                style={{
                                    padding: '12px',
                                    background: 'linear-gradient(to right, #4f46e5, #a855f7)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer'
                                }}
                            >
                                + Add Transaction
                            </button>
                        </form>
                    </div>

                    {/* Transactions List */}
                    <div style={{
                        background: '#f9fafb',
                        padding: '16px',
                        borderRadius: '12px',
                        border: '1px solid #e5e7eb'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                            <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>
                                {filter === 'all' ? 'Recent Transactions' :
                                    filter === 'income' ? 'Income Transactions' : 'Expense Transactions'}
                            </h2>
                            {filter !== 'all' && (
                                <button
                                    onClick={() => setFilter('all')}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: '#6b7280',
                                        fontSize: '12px',
                                        cursor: 'pointer',
                                        textDecoration: 'underline'
                                    }}
                                >
                                    Show All
                                </button>
                            )}
                        </div>
                        <div style={{ maxHeight: '280px', overflowY: 'auto' }}>
                            {transactions.filter(t => filter === 'all' || t.type === filter).length > 0 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    {transactions.filter(t => filter === 'all' || t.type === filter).map((transaction) => (
                                        <div
                                            key={transaction._id}
                                            style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                padding: '12px',
                                                background: 'white',
                                                borderRadius: '8px',
                                                border: '1px solid #e5e7eb'
                                            }}
                                        >
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <span style={{ fontSize: '20px' }}>
                                                    {transaction.type === 'income' ? '💰' : '💸'}
                                                </span>
                                                <div>
                                                    <p style={{ fontWeight: '600', fontSize: '14px', color: '#1f2937', margin: 0 }}>
                                                        {transaction.description}
                                                    </p>
                                                    <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>
                                                        {new Date(transaction.date).toLocaleDateString()} • {transaction.category}
                                                    </p>
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <p style={{
                                                    fontSize: '14px',
                                                    fontWeight: 'bold',
                                                    color: transaction.type === 'income' ? '#10b981' : '#ef4444',
                                                    margin: 0
                                                }}>
                                                    {transaction.type === 'income' ? '+' : '-'}
                                                    {user?.currency}{transaction.amount.toFixed(2)}
                                                </p>
                                                <button
                                                    onClick={() => handleDeleteTransaction(transaction._id)}
                                                    style={{
                                                        background: 'none',
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        fontSize: '18px',
                                                        padding: '4px',
                                                        opacity: 0.6,
                                                        transition: 'opacity 0.2s'
                                                    }}
                                                    onMouseEnter={(e) => e.target.style.opacity = '1'}
                                                    onMouseLeave={(e) => e.target.style.opacity = '0.6'}
                                                    title="Delete transaction"
                                                >
                                                    🗑️
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p style={{ textAlign: 'center', color: '#9ca3af', padding: '20px', fontSize: '14px' }}>
                                    {filter === 'all' ? 'No transactions yet' :
                                        filter === 'income' ? 'No income transactions' : 'No expense transactions'}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Charts */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                    <div style={{
                        background: '#f9fafb',
                        padding: '16px',
                        borderRadius: '12px',
                        border: '1px solid #e5e7eb'
                    }}>
                        <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px', color: '#1f2937' }}>
                            Income & Expenses by Category
                        </h2>
                        {categoryData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={200}>
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                        outerRadius={70}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.type === 'income' ?
                                                    ['#10b981', '#059669', '#047857', '#065f46'][index % 4] :
                                                    COLORS[index % COLORS.length]
                                                }
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <p style={{ textAlign: 'center', color: '#9ca3af', padding: '40px', fontSize: '14px' }}>
                                No data yet
                            </p>
                        )}
                    </div>

                    <div style={{
                        background: '#f9fafb',
                        padding: '16px',
                        borderRadius: '12px',
                        border: '1px solid #e5e7eb'
                    }}>
                        <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px', color: '#1f2937' }}>
                            Category Breakdown (Income & Expenses)
                        </h2>
                        {categoryData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={200}>
                                <BarChart data={categoryData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                    <XAxis dataKey="name" style={{ fontSize: '10px' }} angle={-45} textAnchor="end" height={80} />
                                    <YAxis style={{ fontSize: '12px' }} />
                                    <Tooltip contentStyle={{ background: 'white', border: '1px solid #e5e7eb', fontSize: '12px' }} />
                                    <Bar dataKey="value">
                                        {categoryData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.type === 'income' ? '#10b981' : '#4f46e5'}
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <p style={{ textAlign: 'center', color: '#9ca3af', padding: '40px', fontSize: '14px' }}>
                                No data yet
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
