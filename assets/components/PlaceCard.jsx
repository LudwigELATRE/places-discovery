import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';

const PlaceCard = ({ place, getCategoryIcon, getStarsDisplay, getDefaultImage, formatDate, showFavoriteButton = true, onFavoriteChange }) => {
    const { isAuthenticated } = useAuth();
    const [isFavorite, setIsFavorite] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (isAuthenticated && place.id) {
            checkFavoriteStatus();
        }
    }, [isAuthenticated, place.id]);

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

    const handleFavoriteClick = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (!isAuthenticated || isLoading) return;
        
        setIsLoading(true);
        try {
            const response = await fetch(`/api/places/${place.id}/favorite`, {
                method: 'POST',
                credentials: 'include',
            });
            
            if (response.ok) {
                const data = await response.json();
                setIsFavorite(data.isFavorite);
                
                // Notifier le composant parent du changement
                if (onFavoriteChange) {
                    onFavoriteChange(place.id, data.isFavorite);
                }
            }
        } catch (error) {
            console.error('Error toggling favorite:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="place-card-wrapper">
            <Link
                to={`/app/place/${place.id}`}
                className="place-card-link"
            >
                <div className="place-card">
                    <div className="place-image">
                        <img
                            src={
                                place.imageUrl ||
                                getDefaultImage(place.category)
                            }
                            alt={place.name}
                            onError={(e) => {
                                e.target.src = getDefaultImage(place.category);
                            }}
                        />
                        <div className="place-category-badge">
                            {getCategoryIcon(place.category)}
                        </div>
                        {place.rating && (
                            <div className="place-rating-badge">
                                {getStarsDisplay(place.rating)}
                            </div>
                        )}
                        {isAuthenticated && showFavoriteButton && (
                            <button
                                className={`favorite-button ${isFavorite ? 'favorited' : ''} ${isLoading ? 'loading' : ''}`}
                                onClick={handleFavoriteClick}
                                disabled={isLoading}
                                title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                            >
                                {isLoading ? '⏳' : (isFavorite ? '❤️' : '🤍')}
                            </button>
                        )}
                    </div>

                <div className="place-content">
                    <div className="place-header">
                        <h3 className="place-name">
                            {place.name}
                        </h3>
                        <div className="place-location">
                            📍 {place.city}, {place.country}
                        </div>
                    </div>

                    <p className="place-description">
                        {place.description && place.description.length > 150
                            ? `${place.description.substring(0, 150)}...`
                            : place.description || "Aucune description disponible"}
                    </p>

                    <div className="place-footer">
                        <div className="place-meta">
                            {place.discoveredBy && (
                                <span className="discovered-by">
                                    👤 Par {place.discoveredBy}
                                </span>
                            )}
                            <span className="place-date">
                                📅 {formatDate(place.createdAt)}
                            </span>
                        </div>
                    </div>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default PlaceCard;