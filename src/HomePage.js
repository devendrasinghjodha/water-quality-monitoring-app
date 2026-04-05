import React from 'react';
import './HomePage.css';

const HomePage = () => {
    return (
        <div className="homepage-container">
            <nav className="navbar">
                <div className="navbar-brand">Smart Water</div>
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <a href="#dashboard" className="nav-link">Dashboard</a>
                    </li>
                </ul>
            </nav>
            <header className="hero-section">
                <h1>Smart Water Quality Monitoring System</h1>
            </header>
        </div>
    );
};

export default HomePage;
