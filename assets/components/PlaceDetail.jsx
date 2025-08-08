import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {useAuth} from "./AuthContext";

const PlaceDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [place, setPlace] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { isAuthenticated } = useAuth();
    const [isFavorite, setIsFavorite] = useState(false);
    const [favoriteLoading, setFavoriteLoading] = useState(false);

    useEffect(() => {
        if (isAuthenticated && place && place.id) {
            checkFavoriteStatus();
        }
    }, [isAuthenticated, place]);

    const checkFavoriteStatus = async () => {
        try {
            const response = await fetch(`/api/places/${place.id}/is-favorite`, {
                credentials: 'include',
            });
            if (response.ok) {
                const data = await response.json();
                setIsFavorite(data.isFavorite);
            }
        } catch (error) {
            console.error('Error checking favorite status:', error);
        }
    };

    const fetchPlace = async () => {
        try {
            const response = await fetch(`/api/places/${id}`, {
                headers: {
                    'Accept': 'application/json',
                }
            });

            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('Lieu non trouvé');
                }
                throw new Error('Erreur lors du chargement');
            }

            const data = await response.json();
            setPlace(data);
            setLoading(false);

        } catch (error) {
            setError(error.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchPlace();
        }
    }, [id]);

    const getCategoryIcon = (category) => {
        const icons = {
            restaurant: '🍽️',
            cafe: '☕',
            hotel: '🏨',
            attraction: '🎯',
            museum: '🏛️',
            park: '🌳',
            beach: '🏖️',
            shopping: '🛍️',
            nightlife: '🌙',
            other: '🔹'
        };
        return icons[category] || '📍';
    };

    const getCategoryLabel = (category) => {
        const labels = {
            restaurant: 'Restaurant',
            cafe: 'Café',
            hotel: 'Hôtel',
            attraction: 'Attraction',
            museum: 'Musée',
            park: 'Parc',
            beach: 'Plage',
            shopping: 'Shopping',
            nightlife: 'Vie nocturne',
            other: 'Autre'
        };
        return labels[category] || category;
    };

    const getStarsDisplay = (rating) => {
        if (!rating) return '';
        const numRating = parseFloat(rating);
        const fullStars = Math.floor(numRating);
        const hasHalfStar = numRating % 1 !== 0;

        let stars = '⭐'.repeat(fullStars);
        if (hasHalfStar) stars += '✨';

        return `${stars} ${rating}/5`;
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('fr-FR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getDefaultImage = (category) => {
        const images = {
            restaurant: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
            cafe: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=600&fit=crop',
            hotel: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop',
            attraction: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a1e?w=800&h=600&fit=crop',
            museum: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=800&h=600&fit=crop',
            park: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop',
            beach: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop',
            shopping: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
            nightlife: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop'
        };
        return images[category] || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop';
    };

    const handleFavoriteClick = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (!isAuthenticated || favoriteLoading) return;
        
        setFavoriteLoading(true);
        try {
            const response = await fetch(`/api/places/${place.id}/favorite`, {
                method: 'POST',
                credentials: 'include',
            });
            
            if (response.ok) {
                const data = await response.json();
                setIsFavorite(data.isFavorite);
            }
        } catch (error) {
            console.error('Error toggling favorite:', error);
        } finally {
            setFavoriteLoading(false);
        }
    };

    const openGoogleMaps = () => {
        if (place.latitude && place.longitude) {
            const url = `https://www.google.com/maps?q=${place.latitude},${place.longitude}`;
            window.open(url, '_blank');
        } else {
            const url = `https://www.google.com/maps/search/${encodeURIComponent(place.name + ' ' + place.city + ' ' + place.country)}`;
            window.open(url, '_blank');
        }
    };

    if (loading) {
        return (
            <div className="place-detail-container">
                <div className="loading">
                    <div className="loading-spinner"></div>
                    <p>Chargement du lieu...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="place-detail-container">
                <div className="error-page">
                    <h1>😔 Oups !</h1>
                    <p>{error}</p>
                    <div className="error-actions">
                        <button onClick={() => navigate(-1)} className="btn-secondary">
                            ← Retour
                        </button>
                        <Link to="/app" className="btn-primary">
                            🏠 Accueil
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    if (!place) {
        return null;
    }

    return (
        <div className="place-detail-container">
            {/* Header avec navigation */}
            <div className="place-detail-header">
                <button onClick={() => navigate(-1)} className="back-button">
                    ← Retour
                </button>
                <div className="breadcrumb">
                    <Link to="/app">Accueil</Link>
                    <span> / </span>
                    <span>{place.name}</span>
                </div>
            </div>

            {/* Image principale */}
            <div className="place-detail-image">
                <img
                    src={place.imageUrl || getDefaultImage(place.category)}
                    alt={place.name}
                    onError={(e) => {
                        e.target.src = getDefaultImage(place.category);
                    }}
                />
                <div className="image-overlay">
                    <div className="place-category-badge-large">
                        {getCategoryIcon(place.category)} {getCategoryLabel(place.category)}
                    </div>
                    {place.rating && (
                        <div className="place-rating-badge-large">
                            {getStarsDisplay(place.rating)}
                        </div>
                    )}
                    {isAuthenticated && (
                        <button
                            className={`favorite-button-detail ${isFavorite ? 'favorited' : ''} ${favoriteLoading ? 'loading' : ''}`}
                            onClick={handleFavoriteClick}
                            disabled={favoriteLoading}
                            title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                        >
                            {favoriteLoading ? '⏳' : (isFavorite ? '❤️' : '🤍')}
                        </button>
                    )}
                </div>
            </div>

            {/* Contenu principal */}
            <div className="place-detail-content">
                <div className="place-detail-main">
                    {/* Titre et localisation */}
                    <div className="place-detail-title">
                        <h1>{place.name}</h1>
                        <div className="place-location-large">
                            📍 {place.city}, {place.country}
                        </div>
                    </div>

                    {/* Description */}
                    <div className="place-description-full">
                        <h2>📖 Description</h2>
                        <p>{place.description}</p>
                    </div>

                    {/* Coordonnées GPS */}
                    {(place.latitude && place.longitude) && (
                        <div className="place-coordinates">
                            <h2>🗺️ Localisation</h2>
                            <div className="coordinates-info">
                                <p>
                                    <strong>Coordonnées GPS :</strong><br/>
                                    Latitude: {place.latitude}<br/>
                                    Longitude: {place.longitude}
                                </p>
                                <button onClick={openGoogleMaps} className="maps-button">
                                    🗺️ Voir sur Google Maps
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar avec infos */}
                <div className="place-detail-sidebar">
                    <div className="place-info-card">
                        <h3>ℹ️ Informations</h3>

                        <div className="info-item">
                            <span className="info-label">Catégorie</span>
                            <span className="info-value">
                                {getCategoryIcon(place.category)} {getCategoryLabel(place.category)}
                            </span>
                        </div>

                        {place.rating && (
                            <div className="info-item">
                                <span className="info-label">Note</span>
                                <span className="info-value">
                                    {getStarsDisplay(place.rating)}
                                </span>
                            </div>
                        )}

                        <div className="info-item">
                            <span className="info-label">Ville</span>
                            <span className="info-value">{place.city}</span>
                        </div>

                        <div className="info-item">
                            <span className="info-label">Pays</span>
                            <span className="info-value">{place.country}</span>
                        </div>

                        {place.discoveredBy && (
                            <div className="info-item">
                                <span className="info-label">Découvert par</span>
                                <span className="info-value">👤 {place.discoveredBy}</span>
                            </div>
                        )}

                        <div className="info-item">
                            <span className="info-label">Ajouté le</span>
                            <span className="info-value">{formatDate(place.createdAt)}</span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="place-actions-card">
                        <h3>🎯 Actions</h3>
                        <button onClick={openGoogleMaps} className="action-button maps">
                            🗺️ Voir sur la carte
                        </button>
                        <button
                            onClick={() => {
                                const text = `Découvrez ${place.name} à ${place.city}, ${place.country} ! ${place.description}`;
                                if (navigator.share) {
                                    navigator.share({
                                        title: place.name,
                                        text: text,
                                        url: window.location.href
                                    });
                                } else {
                                    navigator.clipboard.writeText(`${text} ${window.location.href}`);
                                    alert('Lien copié dans le presse-papiers !');
                                }
                            }}
                            className="action-button share"
                        >
                            📤 Partager ce lieu
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaceDetail;
