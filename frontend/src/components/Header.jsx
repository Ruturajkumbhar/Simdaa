import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('home');
    const isAuthenticated = !!localStorage.getItem('token');

    useEffect(() => {
        const path = location.pathname;
        if (path === '/') setActiveTab('home');
        else if (path === '/career') setActiveTab('career');
        else if (path === '/about') setActiveTab('about');
        else if (path === '/learning') setActiveTab('learning');
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
        window.location.reload();
    };

    return (
        <header className="header">
            <div className="header-container">
                <div className="logo-section">
                    <Link to="/" className="logo-link">
                        {/* Logo will be added after upload */}
                        <div className="logo-placeholder">
                            <span className="company-logo">🏢</span>
                            <span className="company-name">Simdaa</span>
                        </div>
                    </Link>
                </div>

                <nav className="nav-menu">
                    <ul>
                        <li>
                            <Link 
                                to="/" 
                                className={activeTab === 'home' ? 'active' : ''}
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link 
                                to="/career" 
                                className={activeTab === 'career' ? 'active' : ''}
                            >
                                Career
                            </Link>
                        </li>
                        <li>
                            <Link 
                                to="/about" 
                                className={activeTab === 'about' ? 'active' : ''}
                            >
                                About Us
                            </Link>
                        </li>
                        {isAuthenticated && (
                            <li>
                                <Link 
                                    to="/learning" 
                                    className={activeTab === 'learning' ? 'active' : ''}
                                >
                                    Learning
                                </Link>
                            </li>
                        )}
                    </ul>
                </nav>

                <div className="auth-buttons">
                    {isAuthenticated ? (
                        <button onClick={handleLogout} className="logout-btn">
                            Logout
                        </button>
                    ) : (
                        <>
                            <Link to="/login" className="login-btn">Login</Link>
                            <Link to="/register" className="register-btn">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
