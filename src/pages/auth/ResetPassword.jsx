import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import './Auth.css';

const ResetPassword = () => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        if (password.length < 8) {
            setError('Password must be at least 8 characters long');
            return;
        }

        setError('');
        // Mock API call to reset password
        setTimeout(() => {
            setSuccess('Your password has been successfully reset.');
            setTimeout(() => navigate('/login'), 2000);
        }, 1000);
    };

    return (
        <div className="auth-wrapper fade-in" style={{ justifyContent: 'center' }}>
            <div className="auth-form-container" style={{ flex: 'none', width: '100%' }}>
                <div className="auth-card">
                    <div className="user-icon-container" style={{ background: success ? '#10b981' : 'var(--primary-blue)' }}>
                        {success ? <CheckCircle2 size={28} /> : <Lock size={28} />}
                    </div>
                    <h2 className="welcome-text">Reset Password</h2>

                    {!success ? (
                        <>
                            <p className="subtitle">Please enter your new password below.</p>

                            {error && <div className="error-alert">{error}</div>}

                            <form onSubmit={handleSubmit}>
                                <div className="input-group">
                                    <label htmlFor="password"><Lock size={16} /> New Password</label>
                                    <input
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label htmlFor="confirmPassword"><Lock size={16} /> Confirm Password</label>
                                    <input
                                        id="confirmPassword"
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn-primary">
                                    Update Password
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="success-alert" style={{ marginBottom: 0 }}>
                            {success} Redirecting to login...
                        </div>
                    )}

                    {!success && (
                        <div style={{ marginTop: '20px' }}>
                            <Link to="/login" className="back-link">
                                <ArrowLeft size={16} /> Back to Login
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
