import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, KeyRound } from 'lucide-react';
import './Auth.css';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="auth-wrapper fade-in" style={{ justifyContent: 'center' }}>
            <div className="auth-form-container" style={{ flex: 'none', width: '100%' }}>
                <div className="auth-card">
                    <div className="user-icon-container">
                        <KeyRound size={28} />
                    </div>
                    <h2 className="welcome-text">Forgot Password</h2>

                    {!submitted ? (
                        <>
                            <p className="subtitle">Enter your email address and we'll send you a link to reset your password.</p>
                            <form onSubmit={handleSubmit}>
                                <div className="input-group">
                                    <label htmlFor="email"><Mail size={16} /> Email Address</label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="your.email@company.com"
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn-primary">
                                    Send Reset Link
                                </button>
                            </form>
                        </>
                    ) : (
                        <>
                            <p className="subtitle" style={{ color: '#6ee7b7' }}>
                                We've sent a password reset link to <strong>{email}</strong>. Please check your inbox.
                            </p>
                            <div className="form-actions" style={{ justifyContent: 'center', marginTop: '24px' }}>
                                <Link to="/reset-password" style={{ color: 'var(--text-secondary)' }}>
                                    (Mock link: Go to Reset Password)
                                </Link>
                            </div>
                        </>
                    )}

                    <div style={{ marginTop: '20px' }}>
                        <Link to="/login" className="back-link">
                            <ArrowLeft size={16} /> Back to Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
