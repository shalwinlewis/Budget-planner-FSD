import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const CURRENCIES = ['USD', 'INR', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF'];

export default function Signup() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        currency: 'USD',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            return setError('Passwords do not match');
        }

        if (formData.password.length < 6) {
            return setError('Password must be at least 6 characters');
        }

        setLoading(true);

        try {
            await signup(formData.name, formData.email, formData.password, formData.currency);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Failed to create account');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
        width: '100%',
        padding: '10px 14px',
        background: '#f3f4f6',
        border: 'none',
        borderRadius: '12px',
        fontSize: '14px',
        color: '#1f2937',
        outline: 'none',
        transition: 'all 0.2s'
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #6366f1 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <div style={{
                background: 'white',
                borderRadius: '20px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                maxWidth: '420px',
                width: '100%',
                padding: '32px',
                animation: 'fadeIn 0.5s ease-in-out'
            }}>
                {/* Logo and Title - Centered */}
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <div style={{ marginBottom: '10px' }}>
                        <span style={{ fontSize: '48px' }}>💰</span>
                    </div>
                    <h1 style={{
                        fontSize: '32px',
                        fontWeight: 'bold',
                        background: 'linear-gradient(to right, #4f46e5, #a855f7)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '6px'
                    }}>
                        Budget Planner
                    </h1>
                    <p style={{ color: '#6b7280', fontSize: '15px' }}>Create Your Account</p>
                </div>

                {error && (
                    <div style={{
                        background: '#fef2f2',
                        borderLeft: '4px solid #ef4444',
                        padding: '10px',
                        marginBottom: '14px',
                        borderRadius: '8px'
                    }}>
                        <p style={{ color: '#b91c1c', fontSize: '12px', fontWeight: '500' }}>{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '12px' }}>
                        <label style={{ display: 'block', color: '#1f2937', fontWeight: 'bold', marginBottom: '6px', fontSize: '13px' }}>
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            style={inputStyle}
                            placeholder="John Doe"
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '12px' }}>
                        <label style={{ display: 'block', color: '#1f2937', fontWeight: 'bold', marginBottom: '6px', fontSize: '13px' }}>
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            style={inputStyle}
                            placeholder="john@example.com"
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '12px' }}>
                        <label style={{ display: 'block', color: '#1f2937', fontWeight: 'bold', marginBottom: '6px', fontSize: '13px' }}>
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            style={inputStyle}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '12px' }}>
                        <label style={{ display: 'block', color: '#1f2937', fontWeight: 'bold', marginBottom: '6px', fontSize: '13px' }}>
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            style={inputStyle}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', color: '#1f2937', fontWeight: 'bold', marginBottom: '6px', fontSize: '13px' }}>
                            Preferred Currency
                        </label>
                        <select
                            name="currency"
                            value={formData.currency}
                            onChange={handleChange}
                            style={inputStyle}
                        >
                            {CURRENCIES.map((curr) => (
                                <option key={curr} value={curr}>
                                    {curr}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%',
                            background: 'linear-gradient(to right, #4f46e5, #a855f7)',
                            color: 'white',
                            padding: '14px',
                            borderRadius: '12px',
                            fontWeight: 'bold',
                            fontSize: '16px',
                            border: 'none',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            opacity: loading ? 0.5 : 1,
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                            transition: 'all 0.2s'
                        }}
                    >
                        {loading ? 'CREATING ACCOUNT...' : 'GET STARTED'}
                    </button>
                </form>

                <p style={{
                    textAlign: 'center',
                    color: '#6b7280',
                    fontSize: '12px',
                    marginTop: '16px',
                    fontStyle: 'italic',
                    lineHeight: '1.4'
                }}>
                    Your data will be securely stored and<br />accessible from any device
                </p>

                <div style={{ marginTop: '12px', textAlign: 'center' }}>
                    <p style={{ color: '#4b5563', fontSize: '14px' }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{
                            color: '#4f46e5',
                            fontWeight: 'bold',
                            textDecoration: 'none'
                        }}>
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
