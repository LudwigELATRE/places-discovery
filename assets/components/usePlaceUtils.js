const usePlaceUtils = () => {
    const getCategoryIcon = (category) => {
        const icons = {
            restaurant: "🍽️",
            cafe: "☕",
            hotel: "🏨",
            attraction: "🎯",
            museum: "🏛️",
            park: "🌳",
            beach: "🏖️",
            shopping: "🛍️",
            nightlife: "🌙",
            other: "🔹",
        };
        return icons[category] || "📍";
    };

    const getStarsDisplay = (rating) => {
        if (!rating) return "";
        const numRating = parseFloat(rating);
        const fullStars = Math.floor(numRating);
        const hasHalfStar = numRating % 1 !== 0;

        let stars = "⭐".repeat(fullStars);
        if (hasHalfStar) stars += "✨";

        return `${stars} ${rating}/5`;
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const getDefaultImage = (category) => {
        const images = {
            restaurant:
                "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
            cafe: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop",
            hotel: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop",
            attraction:
                "https://images.unsplash.com/photo-1539650116574-75c0c6d73a1e?w=400&h=300&fit=crop",
            museum: "https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=400&h=300&fit=crop",
            park: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop",
            beach: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop",
            shopping:
                "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
            nightlife:
                "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop",
        };
        return (
            images[category] ||
            "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop"
        );
    };

    return {
        getCategoryIcon,
        getStarsDisplay,
        formatDate,
        getDefaultImage
    };
};

export default usePlaceUtils;