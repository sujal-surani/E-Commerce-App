import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import './CheckoutSuccess.css'; // Will create this next

const CheckoutSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const order = location.state?.order;

    useEffect(() => {
        // If someone tries to navigate here directly without an order object, send them home
        if (!order) {
            navigate('/');
        }
        // Scroll to top on load
        window.scrollTo(0, 0);
    }, [order, navigate]);

    if (!order) return null;

    const orderDate = new Date(order.date).toLocaleDateString('en-IN', {
        year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });

    return (
        <div className="container checkout-success-page">
            <div className="cs-wrapper">
                <div className="cs-header">
                    <div className="cs-icon-circle">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    </div>
                    <h2 className="text-gradient">Payment Successful!</h2>
                    <p className="cs-subtitle">Thank you for your purchase. Your order has been placed.</p>
                </div>

                <div className="cs-bill-card">
                    <div className="bill-header">
                        <h3>Invoice / Bill of Supply</h3>
                        <p className="bill-date">{orderDate}</p>
                    </div>

                    <div className="bill-meta">
                        <div className="meta-group">
                            <span className="meta-label">Order ID:</span>
                            <span className="meta-val highlight">{order.id}</span>
                        </div>
                        <div className="meta-group">
                            <span className="meta-label">Payment Method:</span>
                            <span className="meta-val">Online (Demo)</span>
                        </div>
                    </div>

                    <div className="bill-items">
                        <div className="bi-header">
                            <span>Item</span>
                            <span>Qty</span>
                            <span>Price</span>
                            <span>Amount</span>
                        </div>
                        {order.items.map((item, idx) => (
                            <div className="bi-row" key={`${item.id}-${idx}`}>
                                <div className="bi-title">{item.title}</div>
                                <div className="bi-qty">{item.quantity}</div>
                                <div className="bi-price">₹{Number(item.price).toLocaleString('en-IN')}</div>
                                <div className="bi-amount">₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
                            </div>
                        ))}
                    </div>

                    <div className="bill-summary">
                        <div className="bs-row">
                            <span>Subtotal</span>
                            <span>₹{order.total.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="bs-row">
                            <span>Shipping & Handling</span>
                            <span>Free</span>
                        </div>
                        <div className="bs-row bs-total">
                            <span>Grand Total</span>
                            <span className="text-gradient">₹{order.total.toLocaleString('en-IN')}</span>
                        </div>
                    </div>

                    <div className="bill-footer text-secondary">
                        <p>A copy of this receipt has been saved to your account.</p>
                        <p>If you have any questions, please contact support@ecommerce.test</p>
                    </div>
                </div>

                <div className="cs-actions">
                    <Link to="/orders" className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>View My Orders</Link>
                    <Link to="/" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Continue Shopping</Link>
                </div>
            </div>
        </div>
    );
};

export default CheckoutSuccess;
