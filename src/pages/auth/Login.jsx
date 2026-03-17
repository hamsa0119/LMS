import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn, Shield, User, Eye, EyeOff } from 'lucide-react';
import './Auth.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            // Let existing App.jsx navigate us away based on Auth state, or force navigate:
            navigate('/');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-header-premium fade-in-up">
                    <div className="auth-logo-v2">
                        <Shield size={32} />
                    </div>
                    <h1>Leave Management System</h1>
                    <p>Professional Enterprise Solution</p>
                </div>

                <div className="auth-card-modern fade-in-up delay-100">
                    <h2 className="auth-title-large">Welcome Back</h2>
                    <p className="auth-subtitle-small">Enter your credentials to access your account</p>

                    {error && (
                        <div className="error-modern">
                            <Shield size={16} />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="modern-form-group">
                            <label className="modern-label">Email Address</label>
                            <div className="input-wrapper-v2">
                                <Mail className="input-icon-v2" size={18} />
                                <input
                                    type="email"
                                    className="input-premium-v2"
                                    placeholder="name@company.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="modern-form-group">
                            <label className="modern-label">Password</label>
                            <div className="input-wrapper-v2 password-input-wrapper-v2">
                                <Lock className="input-icon-v2" size={18} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className="input-premium-v2"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    className="toggle-password-v2"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="auth-extra-actions">
                            <label className="remember-me-v2">
                                <input type="checkbox" hidden />
                                <div className="custom-checkbox-v2"></div>
                                Remember me
                            </label>
                            <Link to="/forgot-password" university className="forgot-link-v2">
                                Forgot password?
                            </Link>
                        </div>

                        <button type="submit" className="btn-auth-premium" disabled={loading}>
                            {loading ? (
                                'Signing in...'
                            ) : (
                                <>
                                    Sign In <LogIn size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="auth-footer-v2">
                        © 2026 Leave Management System. All rights reserved.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
