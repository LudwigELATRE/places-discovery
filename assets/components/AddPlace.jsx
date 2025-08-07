import React, { useState } from 'react';

const AddPlace = () => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        city: '',
        country: '',
        category: 'restaurant',
        imageUrl: '',
        rating: '',
        latitude: '',
        longitude: '',
        discoveredBy: ''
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

        try {
            const response = await fetch('/api/places', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/ld+json',
                    'Accept': 'application/ld+json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setMessage({ type: 'success', text: 'Lieu ajouté avec succès ! 🎉' });
                setFormData({ 
                    name: '', description: '', city: '', country: '', 
                    category: 'restaurant', imageUrl: '', rating: '', 
                    latitude: '', longitude: '', discoveredBy: '' 
                });
            } else {
                setMessage({ type: 'error', text: 'Erreur lors de l\'ajout du lieu' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Erreur de connexion au serveur' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-place-container">
            <div className="add-place-card">
                <h1 className="add-place-title">🗺️ Partager une découverte</h1>
                <p className="add-place-subtitle">Faites découvrir aux autres un lieu que vous avez aimé !</p>
                
                {message.text && (
                    <div className={`message message-${message.type}`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="place-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="name">Nom du lieu *</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="form-input"
                                placeholder="Ex: Café des Arts"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="category">Catégorie *</label>
                            <select
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="form-select"
                                required
                            >
                                <option value="restaurant">🍽️ Restaurant</option>
                                <option value="cafe">☕ Café</option>
                                <option value="hotel">🏨 Hôtel</option>
                                <option value="attraction">🎯 Attraction</option>
                                <option value="museum">🏛️ Musée</option>
                                <option value="park">🌳 Parc</option>
                                <option value="beach">🏖️ Plage</option>
                                <option value="shopping">🛍️ Shopping</option>
                                <option value="nightlife">🌙 Vie nocturne</option>
                                <option value="other">🔹 Autre</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="city">Ville *</label>
                            <input
                                type="text"
                                id="city"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                required
                                className="form-input"
                                placeholder="Ex: Paris"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="country">Pays *</label>
                            <input
                                type="text"
                                id="country"
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                required
                                className="form-input"
                                placeholder="Ex: France"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description *</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            className="form-textarea"
                            placeholder="Décrivez ce lieu, ce qui le rend spécial, vos recommandations..."
                            rows="4"
                        ></textarea>
                    </div>

                    <div className="form-group">
                        <label htmlFor="imageUrl">URL de l'image</label>
                        <input
                            type="url"
                            id="imageUrl"
                            name="imageUrl"
                            value={formData.imageUrl}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="https://exemple.com/image.jpg"
                        />
                        <small className="form-help">Optionnel - Lien vers une photo du lieu</small>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="rating">Note sur 5</label>
                            <select
                                id="rating"
                                name="rating"
                                value={formData.rating}
                                onChange={handleChange}
                                className="form-select"
                            >
                                <option value="">Pas de note</option>
                                <option value="1.0">⭐ 1/5</option>
                                <option value="1.5">⭐ 1.5/5</option>
                                <option value="2.0">⭐⭐ 2/5</option>
                                <option value="2.5">⭐⭐ 2.5/5</option>
                                <option value="3.0">⭐⭐⭐ 3/5</option>
                                <option value="3.5">⭐⭐⭐ 3.5/5</option>
                                <option value="4.0">⭐⭐⭐⭐ 4/5</option>
                                <option value="4.5">⭐⭐⭐⭐ 4.5/5</option>
                                <option value="5.0">⭐⭐⭐⭐⭐ 5/5</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="discoveredBy">Découvert par</label>
                            <input
                                type="text"
                                id="discoveredBy"
                                name="discoveredBy"
                                value={formData.discoveredBy}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Votre nom/pseudo"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="latitude">Latitude</label>
                            <input
                                type="number"
                                step="any"
                                id="latitude"
                                name="latitude"
                                value={formData.latitude}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Ex: 48.8566"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="longitude">Longitude</label>
                            <input
                                type="number"
                                step="any"
                                id="longitude"
                                name="longitude"
                                value={formData.longitude}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Ex: 2.3522"
                            />
                        </div>
                    </div>

                    <small className="form-help coordinates-help">
                        💡 Coordonnées GPS optionnelles pour localiser précisément le lieu
                    </small>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className={`place-button ${loading ? 'loading' : ''}`}
                    >
                        {loading ? '⏳ Ajout en cours...' : '✨ Partager cette découverte'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddPlace;