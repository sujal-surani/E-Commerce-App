import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Landing.css';

const Landing = () => {
    const { isAuthenticated, user } = useContext(AuthContext);
    const navigate = useNavigate();

    // If already logged in, send them to their respective dashboards
    if (isAuthenticated) {
        if (user?.role === 'admin') {
            navigate('/admin', { replace: true });
        } else {
            navigate('/products', { replace: true });
        }
        return null; // Return null to prevent flicker while redirecting
    }

    return (
        <div className="landing-page">
            <div className="landing-hero container">
                <div className="landing-content">
                    <h1 className="landing-title">
                        Welcome to <br /> <span className="text-gradient">NexStore</span>
                    </h1>
                    <p className="landing-subtitle">
                        Experience the future of e-commerce. Discover premium products with our beautifully crafted interface.
                    </p>
                    <div className="landing-actions">
                        <Link to="/login" className="btn btn-primary btn-lg">Log In to Shop</Link>
                    </div>

                    <div className="landing-features">
                        <div className="feature">
                            <div className="feature-icon">✨</div>
                            <p>Premium Design</p>
                        </div>
                        <div className="feature">
                            <div className="feature-icon">⚡</div>
                            <p>Fast Checkout</p>
                        </div>
                        <div className="feature">
                            <div className="feature-icon">🛡️</div>
                            <p>Secure System</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Landing;
