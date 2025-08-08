import React from 'react';

const About = () => {
    return (
        <div className="about">
            <div className="hero">
                <h1>🌟 À propos de nous</h1>
                <p>Découvrez qui nous sommes et notre mission</p>
            </div>

            <div className="about-content">
                <div className="about-section">
                    <h2>🎯 Notre Mission</h2>
                    <p>
                        Nous croyons que les meilleurs conseils de voyage viennent de ceux qui ont 
                        véritablement exploré et vécu des expériences authentiques. Notre plateforme 
                        permet à une communauté passionnée de voyageurs de partager leurs découvertes 
                        les plus précieuses.
                    </p>
                </div>

                <div className="about-section">
                    <h2>🌍 Notre Vision</h2>
                    <p>
                        Créer un monde où chaque voyage devient une aventure enrichissante grâce aux 
                        recommandations sincères de notre communauté. Que vous cherchiez un restaurant 
                        caché, un musée fascinant ou un parc paisible, vous trouverez ici des conseils 
                        testés et approuvés par de vrais voyageurs.
                    </p>
                </div>

                <div className="about-section">
                    <h2>💫 Comment ça marche</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🔍</div>
                            <h3>Explorez</h3>
                            <p>Parcourez les lieux recommandés par notre communauté dans le monde entier</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">✨</div>
                            <h3>Partagez</h3>
                            <p>Ajoutez vos propres découvertes et aidez d'autres voyageurs</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">⭐</div>
                            <h3>Évaluez</h3>
                            <p>Notez et commentez les lieux pour guider la communauté</p>
                        </div>
                    </div>
                </div>

                <div className="about-section">
                    <h2>🚀 Technologie</h2>
                    <p>
                        Cette application utilise React pour une expérience utilisateur fluide avec 
                        un routage côté client. L'URL change sans rechargement de page pour une 
                        navigation optimale et moderne.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;