import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Welcome to Our Company</h1>
                    <p className="hero-subtitle">
                        We create innovative solutions that transform businesses and improve lives.
                    </p>
                    <div className="hero-buttons">
                        <button className="primary-btn">Learn More</button>
                        <button className="secondary-btn">Contact Us</button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">Why Choose Us</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">💡</div>
                            <h3>Innovation</h3>
                            <p>We stay ahead of the curve with cutting-edge technology and creative solutions.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🤝</div>
                            <h3>Trust</h3>
                            <p>Building long-lasting relationships with our clients through transparency and reliability.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🏆</div>
                            <h3>Quality</h3>
                            <p>Delivering excellence in everything we do, from design to implementation.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🌍</div>
                            <h3>Global Reach</h3>
                            <p>Serving clients worldwide with a diverse team of experts from different cultures.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Preview */}
            <section className="about-preview">
                <div className="container">
                    <div className="about-preview-content">
                        <div className="about-text">
                            <h2>About Our Company</h2>
                            <p>
                                We are a dynamic team of professionals dedicated to providing exceptional 
                                services and solutions. With years of experience in the industry, we've 
                                helped hundreds of clients achieve their goals.
                            </p>
                            <Link to="/about" className="read-more-btn">Read More →</Link>
                        </div>
                        <div className="about-stats">
                            <div className="stat-item">
                                <span className="stat-number">500+</span>
                                <span className="stat-label">Projects Completed</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">100+</span>
                                <span className="stat-label">Happy Clients</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">50+</span>
                                <span className="stat-label">Team Members</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">10+</span>
                                <span className="stat-label">Years Experience</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="services-section">
                <div className="container">
                    <h2 className="section-title">Our Services</h2>
                    <div className="services-grid">
                        <div className="service-item">
                            <h3>Web Development</h3>
                            <p>Custom web applications built with modern technologies.</p>
                        </div>
                        <div className="service-item">
                            <h3>Mobile Apps</h3>
                            <p>Native and cross-platform mobile applications.</p>
                        </div>
                        <div className="service-item">
                            <h3>Cloud Solutions</h3>
                            <p>Scalable cloud infrastructure and deployment.</p>
                        </div>
                        <div className="service-item">
                            <h3>AI & Machine Learning</h3>
                            <p>Intelligent solutions using AI and ML technologies.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
