import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PlaceCard from "./PlaceCard";
import usePlaceUtils from "./usePlaceUtils";

const PlacesList = () => {
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState("all");
    const [pagination, setPagination] = useState({});
    const [allCategories, setAllCategories] = useState([]);
    const [searchParams, setSearchParams] = useSearchParams();

    const { getCategoryIcon, getStarsDisplay, formatDate, getDefaultImage } = usePlaceUtils();

    const currentPage = parseInt(searchParams.get('page') || '1');
    const pageSize = 12;

    const fetchPlaces = async (page = 1, category = "all") => {
        setLoading(true);
        try {
            let url = `/api/places?page=${page}&limit=${pageSize}`;
            if (category && category !== "all") {
                url += `&category=${encodeURIComponent(category)}`;
            }

            const response = await fetch(url, {
                headers: {
                    Accept: "application/json",
                },
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error("Erreur réseau");
            }

            const data = await response.json();
            setPlaces(data.places || []);
            setPagination(data.pagination || {});
            setLoading(false);
        } catch (error) {
            setError(error.message);
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await fetch('/api/places', {
                headers: {
                    Accept: "application/json",
                },
                credentials: 'include',
            });

            if (response.ok) {
                const data = await response.json();
                const categories = [...new Set(data.places.map(place => place.category))];
                setAllCategories(categories);
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    useEffect(() => {
        fetchPlaces(currentPage, filter);
    }, [currentPage, filter]);

    useEffect(() => {
        // Récupérer les catégories seulement une fois au montage
        fetchCategories();
    }, []);

    const handlePageChange = (newPage) => {
        setSearchParams({ page: newPage.toString() });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        setSearchParams({ page: '1' }); // Reset to page 1 when filtering
    };

    // Plus besoin de filtrage côté frontend, c'est fait côté backend
    const filteredPlaces = places;

    const renderPagination = () => {
        if (!pagination.totalPages || pagination.totalPages <= 1) return null;

        const pages = [];
        const { page: currentPage, totalPages } = pagination;

        // Bouton Précédent
        if (pagination.hasPrev) {
            pages.push(
                <button
                    key="prev"
                    onClick={() => handlePageChange(currentPage - 1)}
                    className="pagination-btn"
                >
                    ← Précédent
                </button>
            );
        }

        // Pages numérotées
        const startPage = Math.max(1, currentPage - 2);
        const endPage = Math.min(totalPages, currentPage + 2);

        if (startPage > 1) {
            pages.push(
                <button
                    key={1}
                    onClick={() => handlePageChange(1)}
                    className="pagination-btn"
                >
                    1
                </button>
            );
            if (startPage > 2) {
                pages.push(<span key="ellipsis1" className="pagination-ellipsis">...</span>);
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(
                <button
                    key={i}
                    onClick={() => handlePageChange(i)}
                    className={`pagination-btn ${i === currentPage ? 'active' : ''}`}
                >
                    {i}
                </button>
            );
        }

        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                pages.push(<span key="ellipsis2" className="pagination-ellipsis">...</span>);
            }
            pages.push(
                <button
                    key={totalPages}
                    onClick={() => handlePageChange(totalPages)}
                    className="pagination-btn"
                >
                    {totalPages}
                </button>
            );
        }

        // Bouton Suivant
        if (pagination.hasNext) {
            pages.push(
                <button
                    key="next"
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="pagination-btn"
                >
                    Suivant →
                </button>
            );
        }

        return <div className="pagination">{pages}</div>;
    };

    return (
        <div className="places-list">
            <div className="places-header">
                <h1>🌍 Toutes les découvertes</h1>
                <p>Explorez {pagination.total || 0} lieux partagés par notre communauté</p>
                <Link to="/app" className="back-link">
                    ← Retour à l'accueil
                </Link>
            </div>

            {/* Filtres */}
            {allCategories.length > 0 && (
                <div className="places-filters">
                    <h3>Filtrer par catégorie</h3>
                    <div className="filter-tabs">
                        <button
                            className={filter === "all" ? "filter-tab active" : "filter-tab"}
                            onClick={() => handleFilterChange("all")}
                        >
                            🌍 Tous ({pagination.total || places.length})
                        </button>
                        {allCategories.map((category) => (
                            <button
                                key={category}
                                className={filter === category ? "filter-tab active" : "filter-tab"}
                                onClick={() => handleFilterChange(category)}
                            >
                                {getCategoryIcon(category)} {category}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Contenu */}
            {loading && (
                <div className="loading">
                    <div className="loading-spinner"></div>
                    <p>Chargement des lieux...</p>
                </div>
            )}

            {error && (
                <div className="error">
                    <p>❌ Erreur : {error}</p>
                    <button onClick={() => fetchPlaces(currentPage, filter)} className="retry-button">
                        🔄 Réessayer
                    </button>
                </div>
            )}

            {!loading && !error && (
                <>
                    {/* Informations de pagination */}
                    {pagination.total > 0 && (
                        <div className="pagination-info">
                            <p>
                                Affichage de {((pagination.page - 1) * pagination.limit) + 1} à {Math.min(pagination.page * pagination.limit, pagination.total)}
                                sur {pagination.total} résultats
                                {filter !== "all" && ` (filtrés par "${filter}")`}
                            </p>
                        </div>
                    )}

                    {/* Grille des places */}
                    <div className="places-grid">
                        {filteredPlaces.length === 0 ? (
                            <div className="no-places">
                                <h3>
                                    🗺️ {filter === "all"
                                        ? "Aucun lieu pour le moment"
                                        : `Aucun lieu dans la catégorie "${filter}"`}
                                </h3>
                                <p>
                                    {filter === "all"
                                        ? "Soyez le premier à partager une découverte !"
                                        : "Essayez une autre catégorie ou ajoutez un nouveau lieu."}
                                </p>
                                <Link to="/app/add-place" className="add-first-place-button">
                                    ✨ {filter === "all"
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

                    {/* Pagination */}
                    {renderPagination()}
                </>
            )}
        </div>
    );
};

export default PlacesList;
