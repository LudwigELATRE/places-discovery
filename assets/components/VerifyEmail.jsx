import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

const VerifyEmail = () => {
    const [searchParams] = useSearchParams();
    const [status, setStatus] = useState('loading'); // loading, success, error
    const [message, setMessage] = useState('');
    const [canResend, setCanResend] = useState(false);
    const [email, setEmail] = useState('');
    const [resending, setResending] = useState(false);

    const token = searchParams.get('token');

    useEffect(() => {
        if (token) {
            verifyEmail();
        } else {
            setStatus('error');
            setMessage('Token de vérification manquant');
            setCanResend(true);
        }
    }, [token]);

    const verifyEmail = async () => {
        try {
            const response = await fetch(`/api/auth/verify-email?token=${token}`, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                }
            });

            const data = await response.json();

            if (response.ok) {
                setStatus('success');
                setMessage(data.message);
            } else {
                setStatus('error');
                setMessage(data.error || 'Erreur lors de la vérification');
                setCanResend(true);
            }
        } catch (error) {
            setStatus('error');
            setMessage('Erreur de connexion au serveur');
            setCanResend(true);
        }
    };

    const handleResend = async (e) => {
        e.preventDefault();
        
        if (!email) {
            setMessage('Veuillez saisir votre email');
            return;
        }

        setResending(true);

        try {
            const response = await fetch('/api/auth/resend-verification', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (response.ok) {
                setMessage('Email de vérification renvoyé avec succès !');
                setCanResend(false);
            } else {
                setMessage(data.error || 'Erreur lors du renvoi');
            }
        } catch (error) {
            setMessage('Erreur de connexion au serveur');
        } finally {
            setResending(false);
        }
    };

    return (
        <div className="verify-email-container">
            <div className="verify-email-card">
                {status === 'loading' && (
                    <div className="verify-content">
                        <div className="loading-spinner"></div>
                        <h1>🔍 Vérification en cours...</h1>
                        <p>Veuillez patienter pendant que nous vérifions votre email.</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="verify-content success">
                        <div className="success-icon">✅</div>
                        <h1>Email vérifié !</h1>
                        <p>{message}</p>
                        <div className="verify-actions">
                            <Link to="/app/login" className="btn-primary">
                                🔐 Se connecter
                            </Link>
                            <Link to="/app" className="btn-secondary">
                                🏠 Accueil
                            </Link>
                        </div>
                    </div>
                )}

                {status === 'error' && (
                    <div className="verify-content error">
                        <div className="error-icon">❌</div>
                        <h1>Erreur de vérification</h1>
                        <p>{message}</p>
                        
                        {canResend && (
                            <div className="resend-section">
                                <h3>Renvoyer l'email de vérification</h3>
                                <form onSubmit={handleResend} className="resend-form">
                                    <div className="form-group">
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Votre email"
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                    <button 
                                        type="submit" 
                                        disabled={resending}
                                        className="btn-secondary"
                                    >
                                        {resending ? '📤 Envoi...' : '📤 Renvoyer'}
                                    </button>
                                </form>
                            </div>
                        )}

                        <div className="verify-actions">
                            <Link to="/app/register" className="btn-secondary">
                                ✨ S'inscrire
                            </Link>
                            <Link to="/app/login" className="btn-secondary">
                                🔐 Se connecter
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default VerifyEmail;