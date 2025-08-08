import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PlaceCard from "./PlaceCard";
import usePlaceUtils from "./usePlaceUtils";

const Home = () => {
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState("all");
    const [showScrollTop, setShowScrollTop] = useState(false);
    const { getCategoryIcon, getStarsDisplay, formatDate, getDefaultImage } = usePlaceUtils();

    const fetchPlaces = async () => {
        try {
            const response = await fetch("/api/places?limit=6", {
                headers: {
                    Accept: "application/json",
                },
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error("Erreur réseau");
            }

            const data = await response.json();
            const placesArray = Array.isArray(data) ? data : (data.places || []);
            setPlaces(placesArray);
            setLoading(false);
        } catch (error) {
            setError(error.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPlaces();
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            // Afficher le bouton après avoir scrollé de 300px
            setShowScrollTop(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const filteredPlaces =
        filter === "all"
            ? places
            : places.filter((place) => place.category === filter);

    const categories = [...new Set(places.map((place) => place.category))];

    return (
        <div className="home">
            <div className="hero">
                <h1>🌍 Découvrez des lieux incroyables</h1>
                <p>
                    Explorez les recommandations de notre communauté de
                    voyageurs
                </p>
                <Link to="/app/add-place" className="cta-button">
                    ✨ Partager une découverte
                </Link>
            </div>

            <div className="places-section">
                <div className="places-header">
                    <h2>⭐ Les mieux notées ({filteredPlaces.length})</h2>
                    <Link to="/app/places" className="view-all-link">
                        Voir toutes les places →
                    </Link>

                    {categories.length > 0 && (
                        <div className="filter-tabs">
                            <button
                                className={
                                    filter === "all"
                                        ? "filter-tab active"
                                        : "filter-tab"
                                }
                                onClick={() => setFilter("all")}
                            >
                                🌍 Tous ({places.length})
                            </button>
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    className={
                                        filter === category
                                            ? "filter-tab active"
                                            : "filter-tab"
                                    }
                                    onClick={() => setFilter(category)}
                                >
                                    {getCategoryIcon(category)} {category} (
                                    {
                                        places.filter(
                                            (p) => p.category === category
                                        ).length
                                    }
                                    )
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
                                <h3>
                                    🗺️{" "}
                                    {places.length === 0
                                        ? "Aucun lieu pour le moment"
                                        : `Aucun lieu dans la catégorie "${filter}"`}
                                </h3>
                                <p>
                                    {places.length === 0
                                        ? "Soyez le premier à partager une découverte !"
                                        : "Essayez une autre catégorie ou ajoutez un nouveau lieu."}
                                </p>
                                <Link
                                    to="/app/add-place"
                                    className="add-first-place-button"
                                >
                                    ✨{" "}
                                    {places.length === 0
                                        ? "Partager le premier lieu"
                                        : "Ajouter un lieu"}
                                </Link>
                            </div>
                        ) : (
                            filteredPlaces.map((place) => (
                                <PlaceCard
                                    key={place.id}
                                    place={place}
                                    getCategoryIcon={getCategoryIcon}
                                    getStarsDisplay={getStarsDisplay}
                                    getDefaultImage={getDefaultImage}
                                    formatDate={formatDate}
                                />
                            ))
                        )}
                    </div>
                )}
            </div>

            {/* Section Statistiques */}
            <div className="stats-section">
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon">🌍</div>
                        <div className="stat-number">50+</div>
                        <div className="stat-label">Lieux découverts</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">👥</div>
                        <div className="stat-number">500+</div>
                        <div className="stat-label">Voyageurs actifs</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">⭐</div>
                        <div className="stat-number">4.5</div>
                        <div className="stat-label">Note moyenne</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">🏆</div>
                        <div className="stat-number">25</div>
                        <div className="stat-label">Pays couverts</div>
                    </div>
                </div>
            </div>

            {/* Section Comment ça marche */}
            <div className="how-it-works-section">
                <h2>🚀 Comment ça marche ?</h2>
                <div className="steps-grid">
                    <div className="step-card">
                        <div className="step-number">1</div>
                        <div className="step-icon">🔍</div>
                        <h3>Explorez</h3>
                        <p>Découvrez des lieux authentiques recommandés par notre communauté de voyageurs passionnés.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">2</div>
                        <div className="step-icon">✨</div>
                        <h3>Partagez</h3>
                        <p>Inscrivez-vous et ajoutez vos propres découvertes pour aider d'autres aventuriers.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">3</div>
                        <div className="step-icon">⭐</div>
                        <h3>Évaluez</h3>
                        <p>Notez et commentez les lieux pour guider la communauté vers les meilleures expériences.</p>
                    </div>
                </div>
            </div>

            {/* Section Call to Action */}
            <div className="cta-section">
                <div className="cta-content">
                    <h2>🎯 Prêt à découvrir ?</h2>
                    <p>Rejoignez notre communauté de voyageurs et commencez votre aventure dès maintenant !</p>
                    <div className="cta-buttons">
                        <Link to="/app/places" className="cta-button secondary">
                            🗺️ Explorer tous les lieux
                        </Link>
                        <Link to="/app/register" className="cta-button primary">
                            ✨ Rejoindre la communauté
                        </Link>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="home-footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>🌍 Places Discovery</h3>
                        <p>Découvrez le monde à travers les yeux de voyageurs passionnés.</p>
                    </div>
                    <div className="footer-section">
                        <h4>Navigation</h4>
                        <ul>
                            <li><Link to="/app">Accueil</Link></li>
                            <li><Link to="/app/places">Tous les lieux</Link></li>
                            <li><Link to="/app/about">À propos</Link></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Communauté</h4>
                        <ul>
                            <li><Link to="/app/register">Rejoindre</Link></li>
                            <li><Link to="/app/login">Se connecter</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2025 Places Discovery. Made with ❤️ by our community</p>
                </div>
            </footer>

            <div className="scroll-top">
                <button
                    className={`scroll-to-top-button ${
                        showScrollTop ? "visible" : "hidden"
                    }`}
                    onClick={scrollToTop}
                    aria-label="Retour en haut de la page"
                >
                    ⬆️
                </button>
            </div>
        </div>
    );
};

export default Home;
