import React from 'react';

const AboutUs = () => {
    return (
        <div className="about-page">
            <div className="container">
                <h1 className="page-title">About Us</h1>

                {/* Company Overview */}
                <section className="company-overview">
                    <div className="overview-content">
                        <div className="overview-text">
                            <h2>Who We Are</h2>
                            <p>
                                We are a leading technology company dedicated to delivering innovative 
                                solutions that drive business growth and digital transformation. 
                                Established in 2015, we've grown from a small startup to a global 
                                organization with teams across multiple countries.
                            </p>
                            <p>
                                Our mission is to empower businesses with cutting-edge technology 
                                solutions that are both innovative and practical. We believe in 
                                creating lasting value for our clients through exceptional service 
                                and technical expertise.
                            </p>
                        </div>
                        <div className="overview-image">
                            <div className="image-placeholder">
                                <span>🏢</span>
                                <p>Our Headquarters</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Company Photos */}
                <section className="company-photos">
                    <h2 className="section-title">Our Company</h2>
                    <div className="photos-grid">
                        <div className="photo-item">
                            <div className="photo-placeholder">🏢</div>
                            <p>Office Exterior</p>
                        </div>
                        <div className="photo-item">
                            <div className="photo-placeholder">👥</div>
                            <p>Team Meeting</p>
                        </div>
                        <div className="photo-item">
                            <div className="photo-placeholder">💻</div>
                            <p>Work Environment</p>
                        </div>
                        <div className="photo-item">
                            <div className="photo-placeholder">🎉</div>
                            <p>Company Event</p>
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section className="about-services">
                    <h2 className="section-title">What We Offer</h2>
                    <div className="services-grid">
                        <div className="service-card">
                            <h3>💻 Custom Development</h3>
                            <p>Tailored software solutions built specifically for your business needs.</p>
                        </div>
                        <div className="service-card">
                            <h3>☁️ Cloud Services</h3>
                            <p>Scalable cloud infrastructure and migration services.</p>
                        </div>
                        <div className="service-card">
                            <h3>📱 Mobile Solutions</h3>
                            <p>Native and cross-platform mobile app development.</p>
                        </div>
                        <div className="service-card">
                            <h3>🤖 AI Integration</h3>
                            <p>Intelligent automation and AI-powered solutions.</p>
                        </div>
                    </div>
                </section>

                {/* Team Section */}
                <section className="team-section">
                    <h2 className="section-title">Meet Our Leadership Team</h2>
                    <div className="team-grid">
                        <div className="team-member">
                            <div className="member-photo">👤</div>
                            <h3>John Doe</h3>
                            <p className="member-role">CEO & Founder</p>
                            <p className="member-bio">
                                Visionary leader with 20+ years of experience in technology and business.
                            </p>
                        </div>
                        <div className="team-member">
                            <div className="member-photo">👤</div>
                            <h3>Jane Smith</h3>
                            <p className="member-role">CTO</p>
                            <p className="member-bio">
                                Technology expert specializing in scalable architectures and cloud solutions.
                            </p>
                        </div>
                        <div className="team-member">
                            <div className="member-photo">👤</div>
                            <h3>Mike Johnson</h3>
                            <p className="member-role">Head of Product</p>
                            <p className="member-bio">
                                Product strategist with a passion for creating user-centric solutions.
                            </p>
                        </div>
                        <div className="team-member">
                            <div className="member-photo">👤</div>
                            <h3>Sarah Wilson</h3>
                            <p className="member-role">VP of Marketing</p>
                            <p className="member-bio">
                                Marketing expert driving brand growth and digital engagement.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Company Values */}
                <section className="values-section">
                    <h2 className="section-title">Our Values</h2>
                    <div className="values-grid">
                        <div className="value-item">
                            <div className="value-icon">🤝</div>
                            <h3>Integrity</h3>
                            <p>We operate with honesty and transparency in everything we do.</p>
                        </div>
                        <div className="value-item">
                            <div className="value-icon">💡</div>
                            <h3>Innovation</h3>
                            <p>We constantly push boundaries and embrace new technologies.</p>
                        </div>
                        <div className="value-item">
                            <div className="value-icon">⭐</div>
                            <h3>Excellence</h3>
                            <p>We strive for the highest quality in our work and services.</p>
                        </div>
                        <div className="value-item">
                            <div className="value-icon">🌍</div>
                            <h3>Diversity</h3>
                            <p>We celebrate different perspectives and inclusive culture.</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default AboutUs;
