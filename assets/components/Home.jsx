import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('all');

    const fetchPlaces = async () => {
        try {
            const response = await fetch('/api/places', {
                headers: {
                    'Accept': 'application/json',
                }
            });

            if (!response.ok) {
                throw new Error('Erreur réseau');
            }

            const data = await response.json();
            setPlaces(Array.isArray(data) ? data : []);
            setLoading(false);

        } catch (error) {
            setError(error.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPlaces();
    }, []);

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
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    const getDefaultImage = (category) => {
        const images = {
            restaurant: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
            cafe: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop',
            hotel: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop',
            attraction: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a1e?w=400&h=300&fit=crop',
            museum: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=400&h=300&fit=crop',
            park: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
            beach: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop',
            shopping: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
            nightlife: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop'
        };
        return images[category] || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop';
    };

    const filteredPlaces = filter === 'all' 
        ? places 
        : places.filter(place => place.category === filter);

    const categories = [...new Set(places.map(place => place.category))];

    return (
        <div className="home">
            <div className="hero">
                <h1>🌍 Découvrez des lieux incroyables</h1>
                <p>Explorez les recommandations de notre communauté de voyageurs</p>
                <Link to="/app/add-place" className="cta-button">
                    ✨ Partager une découverte
                </Link>
            </div>

            <div className="places-section">
                <div className="places-header">
                    <h2>Lieux découverts ({filteredPlaces.length})</h2>

                    {categories.length > 0 && (
                        <div className="filter-tabs">
                            <button
                                className={filter === 'all' ? 'filter-tab active' : 'filter-tab'}
                                onClick={() => setFilter('all')}
                            >
                                🌍 Tous ({places.length})
                            </button>
                            {categories.map(category => (
                                <button
                                    key={category}
                                    className={filter === category ? 'filter-tab active' : 'filter-tab'}
                                    onClick={() => setFilter(category)}
                                >
                                    {getCategoryIcon(category)} {category} ({places.filter(p => p.category === category).length})
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {loading && (
                    <div className="loading">
                        <div className="loading-spinner"></div>
                        <p>Chargement des lieux...</p>
                    </div>
                )}

                {error && (
                    <div className="error">
                        <p>❌ Erreur : {error}</p>
                        <button onClick={fetchPlaces} className="retry-button">
                            🔄 Réessayer
                        </button>
                    </div>
                )}

                {!loading && !error && (
                    <div className="places-grid">
                        {filteredPlaces.length === 0 ? (
                            <div className="no-places">
                                <h3>🗺️ {places.length === 0 ? 'Aucun lieu pour le moment' : `Aucun lieu dans la catégorie "${filter}"`}</h3>
                                <p>{places.length === 0 ? 'Soyez le premier à partager une découverte !' : 'Essayez une autre catégorie ou ajoutez un nouveau lieu.'}</p>
                                <Link to="/app/add-place" className="add-first-place-button">
                                    ✨ {places.length === 0 ? 'Partager le premier lieu' : 'Ajouter un lieu'}
                                </Link>
                            </div>
                        ) : (
                            filteredPlaces.map(place => (
                                <Link 
                                    key={place.id} 
                                    to={`/app/place/${place.id}`}
                                    className="place-card-link"
                                >
                                    <div className="place-card">
                                        <div className="place-image">
                                            <img
                                                src={place.imageUrl || getDefaultImage(place.category)}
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
                                        </div>

                                        <div className="place-content">
                                            <div className="place-header">
                                                <h3 className="place-name">{place.name}</h3>
                                                <div className="place-location">
                                                    📍 {place.city}, {place.country}
                                                </div>
                                            </div>

                                            <p className="place-description">
                                                {place.description && place.description.length > 150
                                                    ? `${place.description.substring(0, 150)}...`
                                                    : place.description || 'Aucune description disponible'
                                                }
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
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;