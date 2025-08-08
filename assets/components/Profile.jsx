import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';
import PlaceCard from './PlaceCard';
import usePlaceUtils from './usePlaceUtils';

const Profile = () => {
    const { user, isAuthenticated } = useAuth();
    const [userPlaces, setUserPlaces] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [favoritesCount, setFavoritesCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('places');
    const [stats, setStats] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        firstName: '',
        lastName: '',
        email: ''
    });
    
    const { getCategoryIcon, getStarsDisplay, formatDate, getDefaultImage } = usePlaceUtils();

    useEffect(() => {
        if (isAuthenticated && user) {
            fetchUserPlaces();
            fetchFavoritesCount();
            if (activeTab === 'favorites') {
                fetchFavorites();
            }
            setEditForm({
                firstName: user.firstName || '',
                lastName: user.lastName || '',
                email: user.email || ''
            });
        }
    }, [isAuthenticated, user, activeTab]);

    const fetchUserPlaces = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/user/places', {
                headers: {
                    Accept: 'application/json',
                },
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Erreur lors du chargement de vos places');
            }

            const data = await response.json();
            setUserPlaces(data.places || []);
            setStats(data.stats || {});
            setLoading(false);
        } catch (error) {
            setError(error.message);
            setLoading(false);
        }
    };

    const fetchFavorites = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/favorites', {
                headers: {
                    Accept: 'application/json',
                },
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Erreur lors du chargement des favoris');
            }

            const data = await response.json();
            setFavorites(data.favorites || []);
            setLoading(false);
        } catch (error) {
            setError(error.message);
            setLoading(false);
        }
    };

    const fetchFavoritesCount = async () => {
        try {
            const response = await fetch('/api/user/favorites-count', {
                credentials: 'include',
            });

            if (response.ok) {
                const data = await response.json();
                setFavoritesCount(data.count);
            }
        } catch (error) {
            console.error('Error fetching favorites count:', error);
        }
    };

    const handleFavoriteChange = (placeId, isFavorite) => {
        if (isFavorite) {
            setFavoritesCount(prev => prev + 1);
        } else {
            setFavoritesCount(prev => prev - 1);
            // Si on est sur l'onglet favoris, retirer de la liste
            if (activeTab === 'favorites') {
                setFavorites(prev => prev.filter(place => place.id !== placeId));
            }
        }
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('/api/user/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify(editForm),
            });

            if (!response.ok) {
                throw new Error('Erreur lors de la mise à jour du profil');
            }

            setIsEditing(false);
            // Recharger les données utilisateur
            window.location.reload();
        } catch (error) {
            setError(error.message);
        }
    };

    const handleDeletePlace = async (placeId) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cette place ?')) {
            return;
        }

        try {
            const response = await fetch(`/api/places/${placeId}`, {
                method: 'DELETE',
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Erreur lors de la suppression');
            }

            // Retirer la place de la liste
            setUserPlaces(userPlaces.filter(place => place.id !== placeId));
        } catch (error) {
            setError(error.message);
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="profile-page">
                <div className="auth-required">
                    <h2>🔐 Connexion requise</h2>
                    <p>Vous devez être connecté pour accéder à votre profil.</p>
                    <Link to="/app/login" className="cta-button primary">
                        Se connecter
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="profile-page">
            <div className="profile-header">
                <div className="profile-info">
                    <div className="profile-avatar">
                        <img 
                            src={user?.avatar || `https://www.gravatar.com/avatar/${btoa(user?.email)}?s=150&d=identicon`} 
                            alt="Avatar" 
                            className="avatar-img"
                        />
                    </div>
                    <div className="profile-details">
                        <h1>👋 Bonjour, {user?.firstName} !</h1>
                        <p className="profile-email">{user?.email}</p>
                        <p className="profile-member-since">
                            Membre depuis {formatDate(user?.createdAt)}
                        </p>
                        <button 
                            onClick={() => setIsEditing(!isEditing)}
                            className="edit-profile-btn"
                        >
                            {isEditing ? '❌ Annuler' : '✏️ Modifier le profil'}
                        </button>
                    </div>
                </div>

                {/* Statistiques */}
                <div className="profile-stats">
                    <div className="stat-item">
                        <div className="stat-number">{userPlaces.length}</div>
                        <div className="stat-label">Places ajoutées</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">{stats.averageRating || '0'}</div>
                        <div className="stat-label">Note moyenne</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">{stats.totalViews || '0'}</div>
                        <div className="stat-label">Vues totales</div>
                    </div>
                </div>
            </div>

            {/* Formulaire d'édition */}
            {isEditing && (
                <div className="edit-profile-section">
                    <h3>✏️ Modifier mon profil</h3>
                    <form onSubmit={handleEditSubmit} className="edit-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Prénom</label>
                                <input
                                    type="text"
                                    value={editForm.firstName}
                                    onChange={(e) => setEditForm({...editForm, firstName: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Nom</label>
                                <input
                                    type="text"
                                    value={editForm.lastName}
                                    onChange={(e) => setEditForm({...editForm, lastName: e.target.value})}
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                value={editForm.email}
                                onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-actions">
                            <button type="submit" className="save-btn">
                                💾 Sauvegarder
                            </button>
                            <button 
                                type="button" 
                                onClick={() => setIsEditing(false)}
                                className="cancel-btn"
                            >
                                ❌ Annuler
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Onglets */}
            <div className="profile-tabs">
                <button 
                    className={`tab-btn ${activeTab === 'places' ? 'active' : ''}`}
                    onClick={() => setActiveTab('places')}
                >
                    📍 Mes places ({userPlaces.length})
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
                    onClick={() => setActiveTab('favorites')}
                >
                    ❤️ Favoris ({favoritesCount})
                </button>
            </div>

            {/* Contenu des onglets */}
            <div className="profile-content">
                {activeTab === 'places' && (
                    <div className="places-tab">
                        <div className="places-header">
                            <h2>📍 Mes places ({userPlaces.length})</h2>
                            <Link to="/app/add-place" className="add-place-btn">
                                ✨ Ajouter une place
                            </Link>
                        </div>

                        {loading && (
                            <div className="loading">
                                <div className="loading-spinner"></div>
                                <p>Chargement de vos places...</p>
                            </div>
                        )}

                        {error && (
                            <div className="error">
                                <p>❌ Erreur : {error}</p>
                                <button onClick={fetchUserPlaces} className="retry-button">
                                    🔄 Réessayer
                                </button>
                            </div>
                        )}

                        {!loading && !error && (
                            <>
                                {userPlaces.length === 0 ? (
                                    <div className="no-places">
                                        <h3>🗺️ Aucune place pour le moment</h3>
                                        <p>Commencez par partager votre première découverte !</p>
                                        <Link to="/app/add-place" className="add-first-place-btn">
                                            ✨ Ajouter ma première place
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="user-places-grid">
                                        {userPlaces.map((place) => (
                                            <div key={place.id} className="user-place-card">
                                                <PlaceCard
                                                    place={place}
                                                    getCategoryIcon={getCategoryIcon}
                                                    getStarsDisplay={getStarsDisplay}
                                                    getDefaultImage={getDefaultImage}
                                                    formatDate={formatDate}
                                                    showFavoriteButton={false}
                                                    onFavoriteChange={handleFavoriteChange}
                                                />
                                                <div className="place-actions">
                                                    <Link 
                                                        to={`/app/place/${place.id}/edit`} 
                                                        className="edit-place-btn"
                                                    >
                                                        ✏️ Modifier
                                                    </Link>
                                                    <button 
                                                        onClick={() => handleDeletePlace(place.id)}
                                                        className="delete-place-btn"
                                                    >
                                                        🗑️ Supprimer
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                )}

                {activeTab === 'favorites' && (
                    <div className="favorites-tab">
                        <div className="places-header">
                            <h2>❤️ Mes favoris ({favoritesCount})</h2>
                        </div>

                        {loading && (
                            <div className="loading">
                                <div className="loading-spinner"></div>
                                <p>Chargement de vos favoris...</p>
                            </div>
                        )}

                        {error && (
                            <div className="error">
                                <p>❌ Erreur : {error}</p>
                                <button onClick={fetchFavorites} className="retry-button">
                                    🔄 Réessayer
                                </button>
                            </div>
                        )}

                        {!loading && !error && (
                            <>
                                {favorites.length === 0 ? (
                                    <div className="no-places">
                                        <h3>💔 Aucun favori pour le moment</h3>
                                        <p>Explorez les lieux et ajoutez vos préférés à vos favoris !</p>
                                        <Link to="/app/places" className="add-first-place-btn">
                                            🗺️ Découvrir des lieux
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="user-places-grid">
                                        {favorites.map((place) => (
                                            <div key={place.id} className="user-place-card">
                                                <PlaceCard
                                                    place={place}
                                                    getCategoryIcon={getCategoryIcon}
                                                    getStarsDisplay={getStarsDisplay}
                                                    getDefaultImage={getDefaultImage}
                                                    formatDate={formatDate}
                                                    showFavoriteButton={true}
                                                    onFavoriteChange={handleFavoriteChange}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;