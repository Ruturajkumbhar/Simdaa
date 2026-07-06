import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section">
                    <h3>📍 Company Address</h3>
                    <p>123 Business Street</p>
                    <p>Tech City, TC 12345</p>
                    <p>United States</p>
                </div>

                <div className="footer-section">
                    <h3>🛠️ Services</h3>
                    <ul>
                        <li>Web Development</li>
                        <li>Mobile Applications</li>
                        <li>Cloud Solutions</li>
                        <li>AI & Machine Learning</li>
                        <li>UI/UX Design</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>📞 Contact</h3>
                    <p>📧 info@company.com</p>
                    <p>📱 +1 (555) 123-4567</p>
                    <p>🕐 Mon-Fri: 9AM - 6PM</p>
                </div>

                <div className="footer-section">
                    <h3>🗺️ Location</h3>
                    <div className="map-placeholder">
                        <p>📍 Company Location</p>
                        <div className="mini-map">
                            {/* Replace with actual map embed when ready */}
                            <div className="map-box">
                                <span>🌍 Google Maps</span>
                                <p>Interactive map will be embedded here</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2026 Company Name. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
