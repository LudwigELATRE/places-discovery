import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: ''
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

        // Validation côté client
        if (formData.password !== formData.confirmPassword) {
            setMessage({ type: 'error', text: 'Les mots de passe ne correspondent pas' });
            setLoading(false);
            return;
        }

        if (formData.password.length < 6) {
            setMessage({ type: 'error', text: 'Le mot de passe doit contenir au moins 6 caractères' });
            setLoading(false);
            return;
        }

        const result = await register({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            password: formData.password
        });

        if (result.success) {
            setMessage({ 
                type: 'success', 
                text: 'Compte créé avec succès ! Un email de vérification vous a été envoyé.' 
            });
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                password: '',
                confirmPassword: ''
            });
            
            setTimeout(() => {
                navigate('/app/login');
            }, 2000);
        } else {
            setMessage({ type: 'error', text: result.error });
        }
        
        setLoading(false);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h1 className="auth-title">✨ Créer un compte</h1>
                    <p className="auth-subtitle">Rejoignez notre communauté de découvreurs</p>
                </div>
                
                {message.text && (
                    <div className={`message message-${message.type}`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="firstName">Prénom *</label>
                            <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                                className="form-input"
                                placeholder="Ex: Marie"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="lastName">Nom *</label>
                            <input
                                type="text"
                                id="lastName"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                required
                                className="form-input"
                                placeholder="Ex: Dupont"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email *</label>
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
                        <label htmlFor="password">Mot de passe *</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="Au moins 6 caractères"
                            minLength="6"
                        />
                        <small className="form-help">Minimum 6 caractères</small>
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirmer le mot de passe *</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="Retapez votre mot de passe"
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className={`auth-button ${loading ? 'loading' : ''}`}
                    >
                        {loading ? '⏳ Création du compte...' : '🚀 Créer mon compte'}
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
                    S'inscrire avec Google
                </a>

                <div className="auth-footer">
                    <p>
                        Déjà un compte ? 
                        <Link to="/app/login" className="auth-link">
                            Se connecter
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;