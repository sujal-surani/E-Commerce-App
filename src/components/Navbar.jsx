import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/StoreContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useContext(AuthContext);
    const { getCartCount } = useContext(CartContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="nav-logo">
                    <span className="text-gradient">NexStore</span>
                </Link>
                <div className="nav-links">
                    {/* Only show 'Shop' and 'My Orders' if the user is a normal user */}
                    {isAuthenticated && user?.role !== 'admin' && (
                        <>
                            <Link to="/products" className="nav-link">Shop</Link>
                            <Link to="/orders" className="nav-link">My Orders</Link>
                        </>
                    )}

                    {/* Only show Admin Dashboard if admin */}
                    {isAuthenticated && user?.role === 'admin' && (
                        <Link to="/admin" className="nav-link admin-badge">Manage Store</Link>
                    )}

                    <div className="nav-actions">
                        {!isAuthenticated ? (
                            <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>
                        ) : (
                            <>
                                <span className="welcome-text">Hi, {user?.username}</span>
                                {user?.role !== 'admin' && (
                                    <Link to="/cart" className="cart-link">
                                        Cart
                                        {getCartCount() > 0 && <span className="cart-count">{getCartCount()}</span>}
                                    </Link>
                                )}
                                <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
