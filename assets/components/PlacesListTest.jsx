import React, { useState, useEffect } from "react";

const PlacesListTest = () => {
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchPlaces = async () => {
        try {
            setLoading(true);
            console.log("Fetching places...");
            const response = await fetch('/api/places?page=1&limit=12', {
                headers: {
                    Accept: "application/json",
                },
                credentials: 'include',
            });

            console.log("Response status:", response.status);
            
            if (!response.ok) {
                throw new Error("Erreur réseau");
            }

            const data = await response.json();
            console.log("Data received:", data);
            setPlaces(data.places || []);
            setLoading(false);
        } catch (error) {
            console.error("Error:", error);
            setError(error.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPlaces();
    }, []);

    if (loading) {
        return <div>Chargement test...</div>;
    }

    if (error) {
        return <div>Erreur test: {error}</div>;
    }

    return (
        <div>
            <h1>Test PlacesList</h1>
            <p>Nombre de places: {places.length}</p>
            {places.map(place => (
                <div key={place.id} style={{border: '1px solid #ccc', margin: '10px', padding: '10px'}}>
                    <h3>{place.name}</h3>
                    <p>{place.city}, {place.country}</p>
                    <p>Catégorie: {place.category}</p>
                </div>
            ))}
        </div>
    );
};

export default PlacesListTest;