import React, { useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import './OrderHistory.css'; // Will create this next

const OrderHistory = () => {
    const { user, isAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();

    // Guard route: Only logged-in users can view order history
    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login');
        }
        window.scrollTo(0, 0);
    }, [isAuthenticated, navigate]);

    if (!user) return null;

    const orders = user.orders || [];

    return (
        <div className="container orders-page">
            <header className="orders-header">
                <h2 className="text-gradient">Purchase History</h2>
                <p className="text-secondary">View and track all your past orders.</p>
            </header>

            {orders.length === 0 ? (
                <div className="empty-orders">
                    <div className="eo-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                    </div>
                    <h3>No Orders Yet</h3>
                    <p>Looks like you haven't made any purchases yet.</p>
                    <Link to="/products" className="btn btn-primary mt-4">Start Shopping</Link>
                </div>
            ) : (
                <div className="orders-list">
                    {orders.map((order, index) => {
                        const orderDate = new Date(order.date).toLocaleDateString('en-IN', {
                            year: 'numeric', month: 'short', day: 'numeric'
                        });

                        return (
                            <div key={order.id || index} className="order-card">
                                <div className="oc-header">
                                    <div className="oc-header-left">
                                        <div className="oc-status">
                                            <span className="status-dot"></span> Delivered
                                        </div>
                                        <span className="oc-date">{orderDate}</span>
                                    </div>
                                    <div className="oc-header-right">
                                        <span className="oc-id">{order.id}</span>
                                    </div>
                                </div>

                                <div className="oc-body">
                                    <div className="oc-items-preview">
                                        {/* Show images of first 3 items */}
                                        <div className="oc-image-stack">
                                            {order.items.slice(0, 3).map((item, i) => (
                                                <div key={i} className="oc-thumb">
                                                    <img src={item.image} alt={item.title} />
                                                    {item.quantity > 1 && <span className="oc-thumb-qty">x{item.quantity}</span>}
                                                </div>
                                            ))}
                                            {order.items.length > 3 && (
                                                <div className="oc-thumb-more">
                                                    +{order.items.length - 3}
                                                </div>
                                            )}
                                        </div>
                                        <div className="oc-item-names">
                                            <p>{order.items[0].title} {order.items.length > 1 ? `and ${order.items.length - 1} other item(s)` : ''}</p>
                                        </div>
                                    </div>

                                    <div className="oc-total">
                                        <span className="label">Total Amount</span>
                                        <span className="amount">₹{order.total.toLocaleString('en-IN')}</span>
                                    </div>
                                </div>
                                <div className="oc-footer">
                                    <button className="btn btn-outline btn-sm" onClick={() => alert("Invoice download simulation.")}>Download Invoice</button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
