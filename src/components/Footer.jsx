import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <h3 className="text-gradient">NexStore</h3>
                    <p className="footer-text">Premium products with a stunning microproject aesthetic.</p>
                </div>
                <div className="footer-links">
                    <div className="link-group">
                        <h4>Shop</h4>
                        <a href="#">Electronics</a>
                        <a href="#">Wearables</a>
                        <a href="#">Accessories</a>
                    </div>
                    <div className="link-group">
                        <h4>Company</h4>
                        <a href="#">About Us</a>
                        <a href="#">Careers</a>
                        <a href="#">Contact</a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom container">
                <p>&copy; {new Date().getFullYear()} NexStore App. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
