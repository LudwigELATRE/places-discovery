import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import ProtectedRoute from './ProtectedRoute';
import Home from './Home';
import About from './About';
import Login from './Login';
import Register from './Register';
import AddPlace from './AddPlace';
import PlaceDetail from './PlaceDetail';
import PlacesList from './PlacesList';
import PlacesListTest from './PlacesListTest';
import Profile from './Profile';
import VerifyEmail from './VerifyEmail';

const Navbar = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        window.location.href = '/app';
    };

    const toggleUserMenu = () => {
        setUserMenuOpen(!userMenuOpen);
    };

    const closeUserMenu = () => {
        setUserMenuOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <h1 className="nav-title">🌍 Places Discovery</h1>
                <div className="nav-links">
                    <Link to="/app" className="nav-link">🏠 Accueil</Link>
                    <Link to="/app/places" className="nav-link">📍 Tous les lieux</Link>
                    <Link to="/app/about" className="nav-link">ℹ️ À propos</Link>

                    {isAuthenticated ? (
                        <>
                            <div className="user-menu-container">
                                <button
                                    className="user-menu-toggle"
                                    onClick={toggleUserMenu}
                                    aria-expanded={userMenuOpen}
                                    aria-haspopup="true"
                                >
                                    <img
                                        src={user?.avatar || `https://www.gravatar.com/avatar/${btoa(user?.email || '')}?s=40&d=identicon`}
                                        alt="Avatar"
                                        className="user-avatar"
                                    />
                                    <span className="user-name">{user?.firstName}</span>
                                    <span className={`burger-icon ${userMenuOpen ? 'open' : ''}`}>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </span>
                                </button>

                                {userMenuOpen && (
                                    <>
                                        <div className="menu-overlay" onClick={closeUserMenu}></div>
                                        <div className="user-dropdown">
                                            <div className="dropdown-header">
                                                <img
                                                    src={user?.avatar || `https://www.gravatar.com/avatar/${btoa(user?.email || '')}?s=50&d=identicon`}
                                                    alt="Avatar"
                                                    className="dropdown-avatar"
                                                />
                                                <div className="dropdown-info">
                                                    <div className="dropdown-name">{user?.firstName} {user?.lastName}</div>
                                                    <div className="dropdown-email">{user?.email}</div>
                                                </div>
                                            </div>

                                            <div className="dropdown-separator"></div>

                                            <div className="dropdown-menu">
                                                <Link
                                                    to="/app/add-place"
                                                    className="dropdown-item"
                                                    onClick={closeUserMenu}
                                                >
                                                    ➕ Ajouter un lieu
                                                </Link>
                                                <Link
                                                    to="/app/profile"
                                                    className="dropdown-item"
                                                    onClick={closeUserMenu}
                                                >
                                                    👤 Mon Profil
                                                </Link>
                                                <button
                                                    onClick={handleLogout}
                                                    className="dropdown-item logout-item"
                                                >
                                                    🚪 Déconnexion
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/app/login" className="nav-link">🔐 Connexion</Link>
                            <Link to="/app/register" className="nav-link">✨ S'inscrire</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

const AppContent = () => {
    return (
        <div className="app">
            <Navbar />

            <main className="main-content">
                <Routes>
                    <Route path="/app" element={<Home />} />
                    <Route path="/app/places" element={<PlacesList />} />
                    <Route
                        path="/app/add-place"
                        element={
                            <ProtectedRoute requireAuth={true}>
                                <AddPlace />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/app/profile"
                        element={
                            <ProtectedRoute requireAuth={true}>
                                <Profile />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="/app/place/:id" element={<PlaceDetail />} />
                    <Route path="/app/about" element={<About />} />
                    <Route
                        path="/app/login"
                        element={
                            <ProtectedRoute requireAuth={false}>
                                <Login />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/app/register"
                        element={
                            <ProtectedRoute requireAuth={false}>
                                <Register />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="/app/verify-email" element={<VerifyEmail />} />
                </Routes>
            </main>
        </div>
    );
};

const App = () => {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
};

export default App;
