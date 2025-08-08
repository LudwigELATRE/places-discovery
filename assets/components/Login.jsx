import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        const result = await login(formData);
        
        if (result.success) {
            setMessage({ type: 'success', text: 'Connexion réussie !' });
            setTimeout(() => {
                navigate('/app');
            }, 1000);
        } else {
            setMessage({ type: 'error', text: result.error });
        }
        
        setLoading(false);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h1 className="auth-title">🔐 Connexion</h1>
                    <p className="auth-subtitle">Bon retour parmi nous !</p>
                </div>
                
                {message.text && (
                    <div className={`message message-${message.type}`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="votre@email.com"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Mot de passe</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="Votre mot de passe"
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className={`auth-button ${loading ? 'loading' : ''}`}
                    >
                        {loading ? '⏳ Connexion...' : '🚀 Se connecter'}
                    </button>
                </form>

                <div className="auth-divider">
                    <span>ou</span>
                </div>

                <a href="/connect/google" className="google-button">
                    <img 
                        src="https://developers.google.com/identity/images/g-logo.png" 
                        alt="Google" 
                        width="18" 
                        height="18"
                    />
                    Se connecter avec Google
                </a>

                <div className="auth-footer">
                    <p>
                        Pas encore de compte ? 
                        <Link to="/app/register" className="auth-link">
                            S'inscrire
                        </Link>
                    </p>
                    <p>
                        <a href="#" className="auth-link-muted">
                            Mot de passe oublié ?
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;