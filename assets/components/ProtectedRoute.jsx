import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const ProtectedRoute = ({ children, redirectTo = '/app/login', requireAuth = true }) => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner">⏳ Chargement...</div>
            </div>
        );
    }

    // Si l'utilisateur doit être connecté mais ne l'est pas
    if (requireAuth && !isAuthenticated) {
        return <Navigate to={redirectTo} replace />;
    }

    // Si l'utilisateur ne doit PAS être connecté mais l'est (pages login/register)
    if (!requireAuth && isAuthenticated) {
        return <Navigate to="/app" replace />;
    }

    return children;
};

export default ProtectedRoute;