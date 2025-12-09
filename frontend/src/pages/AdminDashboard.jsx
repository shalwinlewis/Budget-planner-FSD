import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

export default function AdminDashboard() {
    const { user, logout } = useAuth();
    const [loading, setLoading] = useState(true);
    const [analytics, setAnalytics] = useState(null);
    const [users, setUsers] = useState([]);
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        fetchAdminData();
    }, []);

    const fetchAdminData = async () => {
        try {
            const [analyticsData, usersData, transactionsData] = await Promise.all([
                api.get('/admin/analytics'),
                api.get('/admin/users'),
                api.get('/admin/transactions?limit=20'),
            ]);

            setAnalytics(analyticsData.analytics);
            setUsers(usersData.users);
            setTransactions(transactionsData.transactions);
        } catch (error) {
            console.error('Error fetching admin data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleBlockUser = async (userId) => {
        try {
            await api.put(`/admin/users/${userId}/block`);
            fetchAdminData();
        } catch (error) {
            console.error('Error blocking user:', error);
        }
    };

    const handleDeleteUser = async (userId) => {
        if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
            try {
                await api.delete(`/admin/users/${userId}`);
                fetchAdminData();
            } catch (error) {
                console.error('Error deleting user:', error);
            }
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Header */}
            <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                            <p className="opacity-90">System Overview & Management</p>
                        </div>
                        <div className="flex gap-4">
                            <button onClick={() => window.location.href = '/dashboard'} className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100">
                                User Dashboard
                            </button>
                            <button onClick={logout} className="bg-white/20 px-6 py-2 rounded-lg font-semibold hover:bg-white/30">
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Analytics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                        <h3 className="text-sm font-semibold opacity-90">Total Users</h3>
                        <p className="text-4xl font-bold mt-2">{analytics?.totalUsers || 0}</p>
                    </div>
                    <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
                        <h3 className="text-sm font-semibold opacity-90">Total Transactions</h3>
                        <p className="text-4xl font-bold mt-2">{analytics?.totalTransactions || 0}</p>
                    </div>
                    <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                        <h3 className="text-sm font-semibold opacity-90">Platform Volume</h3>
                        <p className="text-3xl font-bold mt-2">${analytics?.platformVolume?.toFixed(2) || '0.00'}</p>
                    </div>
                    <div className="card bg-gradient-to-br from-pink-500 to-pink-600 text-white">
                        <h3 className="text-sm font-semibold opacity-90">Total Income</h3>
                        <p className="text-3xl font-bold mt-2">${analytics?.totalIncome?.toFixed(2) || '0.00'}</p>
                    </div>
                </div>

                {/* Users Management */}
                <div className="card mb-8">
                    <h2 className="text-2xl font-bold mb-6">User Management</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-4 py-3 text-left">Name</th>
                                    <th className="px-4 py-3 text-left">Email</th>
                                    <th className="px-4 py-3 text-left">Role</th>
                                    <th className="px-4 py-3 text-left">Currency</th>
                                    <th className="px-4 py-3 text-left">Joined</th>
                                    <th className="px-4 py-3 text-left">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((u) => (
                                    <tr key={u._id} className="border-b hover:bg-gray-50">
                                        <td className="px-4 py-3 font-semibold">{u.name}</td>
                                        <td className="px-4 py-3">{u.email}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                                {u.role}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">{u.currency}</td>
                                        <td className="px-4 py-3 text-sm text-gray-600">
                                            {new Date(u.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleBlockUser(u._id)}
                                                    className="text-yellow-600 hover:text-yellow-700 font-semibold text-sm"
                                                >
                                                    Block
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteUser(u._id)}
                                                    className="text-red-600 hover:text-red-700 font-semibold text-sm"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Transactions */}
                <div className="card">
                    <h2 className="text-2xl font-bold mb-6">Recent Platform Transactions</h2>
                    <div className="space-y-3">
                        {transactions.map((transaction) => (
                            <div
                                key={transaction._id}
                                className="flex justify-between items-center p-4 bg-gray-50 rounded-lg"
                            >
                                <div>
                                    <p className="font-semibold">{transaction.description}</p>
                                    <p className="text-sm text-gray-600">
                                        {transaction.userId?.name} • {transaction.category} • {new Date(transaction.date).toLocaleDateString()}
                                    </p>
                                </div>
                                <p
                                    className={`text-lg font-bold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                                        }`}
                                >
                                    {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
