import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Login from './Login';
import AddPlace from './AddPlace';
import PlaceDetail from './PlaceDetail';

const App = () => {
    return (
        <div className="app">
            <nav className="navbar">
                <div className="nav-container">
                    <h1 className="nav-title">🌍 Places Discovery</h1>
                    <div className="nav-links">
                        <Link to="/app" className="nav-link">🏠 Accueil</Link>
                        <Link to="/app/add-place" className="nav-link">✨ Découverte</Link>
                        <Link to="/app/about" className="nav-link">ℹ️ À propos</Link>
                        <Link to="/app/login" className="nav-link">🔐 Connexion</Link>
                    </div>
                </div>
            </nav>
            
            <main className="main-content">
                <Routes>
                    <Route path="/app" element={<Home />} />
                    <Route path="/app/add-place" element={<AddPlace />} />
                    <Route path="/app/place/:id" element={<PlaceDetail />} />
                    <Route path="/app/about" element={<About />} />
                    <Route path="/app/login" element={<Login />} />
                </Routes>
            </main>
        </div>
    );
};

export default App;