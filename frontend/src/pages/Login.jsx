import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Failed to login');
        } finally {
            setLoading(false);
        }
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
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                    <div style={{ marginBottom: '12px' }}>
                        <span style={{ fontSize: '56px' }}>💰</span>
                    </div>
                    <h1 style={{
                        fontSize: '36px',
                        fontWeight: 'bold',
                        background: 'linear-gradient(to right, #4f46e5, #a855f7)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '8px'
                    }}>
                        Budget Planner
                    </h1>
                    <p style={{ color: '#6b7280', fontSize: '16px' }}>Track Your Finances with Ease</p>
                </div>

                {error && (
                    <div style={{
                        background: '#fef2f2',
                        borderLeft: '4px solid #ef4444',
                        padding: '12px',
                        marginBottom: '16px',
                        borderRadius: '8px'
                    }}>
                        <p style={{ color: '#b91c1c', fontSize: '13px', fontWeight: '500' }}>{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{
                            display: 'block',
                            color: '#1f2937',
                            fontWeight: 'bold',
                            marginBottom: '8px',
                            fontSize: '15px'
                        }}>
                            Enter Your Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '12px 16px',
                                background: '#f3f4f6',
                                border: 'none',
                                borderRadius: '12px',
                                fontSize: '15px',
                                color: '#1f2937',
                                outline: 'none',
                                transition: 'all 0.2s'
                            }}
                            placeholder="john@example.com"
                            required
                            onFocus={(e) => e.target.style.background = '#e5e7eb'}
                            onBlur={(e) => e.target.style.background = '#f3f4f6'}
                        />
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <label style={{
                            display: 'block',
                            color: '#1f2937',
                            fontWeight: 'bold',
                            marginBottom: '8px',
                            fontSize: '15px'
                        }}>
                            Enter Your Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '12px 16px',
                                background: '#f3f4f6',
                                border: 'none',
                                borderRadius: '12px',
                                fontSize: '15px',
                                color: '#1f2937',
                                outline: 'none',
                                transition: 'all 0.2s'
                            }}
                            placeholder="••••••••"
                            required
                            onFocus={(e) => e.target.style.background = '#e5e7eb'}
                            onBlur={(e) => e.target.style.background = '#f3f4f6'}
                        />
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
                        onMouseEnter={(e) => !loading && (e.target.style.transform = 'translateY(-2px)')}
                        onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                    >
                        {loading ? 'LOGGING IN...' : 'GET STARTED'}
                    </button>
                </form>

                <p style={{
                    textAlign: 'center',
                    color: '#6b7280',
                    fontSize: '13px',
                    marginTop: '20px',
                    fontStyle: 'italic',
                    lineHeight: '1.5'
                }}>
                    Your data will be securely stored and<br />accessible from any device
                </p>

                <div style={{ marginTop: '16px', textAlign: 'center' }}>
                    <p style={{ color: '#4b5563', fontSize: '14px' }}>
                        Don't have an account?{' '}
                        <Link to="/signup" style={{
                            color: '#4f46e5',
                            fontWeight: 'bold',
                            textDecoration: 'none'
                        }}>
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
