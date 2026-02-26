import React, { useContext } from 'react';
import { CartContext } from '../context/StoreContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);

    return (
        <div className="product-card group">
            <div className="product-image-container">
                <img src={product.image} alt={product.title || product.name} className="product-image" />
                <div className="product-overlay">
                    <button
                        className="btn btn-primary add-to-cart-btn"
                        onClick={() => addToCart(product)}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
            <div className="product-info">
                <div className="product-header">
                    <h3 className="product-title">{product.title || product.name}</h3>
                    <span className="product-price">₹{Number(product.price).toLocaleString('en-IN')}</span>
                </div>
                <p className="product-category">{product.category}</p>
                <p className="product-stock text-sm">
                    {product.rating ? `${product.rating.count} reviews` : 'In stock'}
                </p>
            </div>
        </div>
    );
};

export default ProductCard;
