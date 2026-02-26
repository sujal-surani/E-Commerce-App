import React, { useState, useContext, useMemo } from 'react';
import { ProductContext } from '../context/StoreContext';
import './ManageProducts.css';
import './Admin.css';

const ManageProducts = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useContext(ProductContext);

    // Form State
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [image, setImage] = useState('');

    // Edit & Custom Delete State
    const [editingId, setEditingId] = useState(null);
    const [productToDelete, setProductToDelete] = useState(null);

    // Filter State
    const [filterCategory, setFilterCategory] = useState('All');

    // Get unique categories for dropdowns
    const categories = useMemo(() => {
        const cats = new Set(products.map(p => p.category));
        return Array.from(cats);
    }, [products]);

    const filteredProducts = useMemo(() => {
        if (filterCategory === 'All') return products;
        return products.filter(p => p.category === filterCategory);
    }, [products, filterCategory]);

    const resetForm = () => {
        setTitle('');
        setPrice('');
        setDescription('');
        setCategory('');
        setImage('');
        setEditingId(null);
    };

    const handleSaveProduct = (e) => {
        e.preventDefault();
        if (!title || !price || !category) {
            alert("Title, Price, and Category are required.");
            return;
        }

        if (editingId) {
            // Update Existing Product
            const existingProduct = products.find(p => p.id === editingId);
            const updated = {
                ...existingProduct,
                title,
                price: Number(price),
                description: description || "No description provided.",
                category,
                image: image || "https://dummyimage.com/400x400/222222/ffffff&text=No+Image"
            };
            updateProduct(updated);
        } else {
            // Add New Product
            const newProduct = {
                title,
                price: Number(price),
                description: description || "No description provided.",
                category,
                image: image || "https://dummyimage.com/400x400/222222/ffffff&text=No+Image",
                rating: { rate: 0, count: 0 }
            };
            addProduct(newProduct);
        }

        resetForm();
    };

    const handleEditClick = (product) => {
        setTitle(product.title);
        setPrice(product.price);
        setDescription(product.description || '');
        setCategory(product.category);
        setImage(product.image || '');
        setEditingId(product.id);

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // ----- NEW DELETE LOGIC -----
    const handleDeleteClick = (product) => {
        setProductToDelete(product);
    };

    const confirmDelete = () => {
        if (productToDelete) {
            deleteProduct(productToDelete.id);
            if (editingId === productToDelete.id) resetForm();
            setProductToDelete(null); // Close modal
        }
    };

    const cancelDelete = () => {
        setProductToDelete(null); // Close modal
    };
    // ----------------------------

    return (
        <div className="admin-layout container">

            {/* Custom Delete Confirmation Modal */}
            {productToDelete && (
                <div style={{
                    position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.75)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999,
                    backdropFilter: 'blur(3px)'
                }}>
                    <div style={{
                        backgroundColor: 'var(--bg-card)', padding: '2.5rem', borderRadius: '12px',
                        maxWidth: '450px', width: '90%', textAlign: 'center',
                        border: '1px solid rgba(255,107,107,0.3)',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                    }}>
                        <h3 style={{ marginBottom: '1rem', color: '#ff6b6b', fontSize: '1.5rem' }}>Delete Product?</h3>
                        <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                            Are you sure you want to permanently delete "<strong>{productToDelete.title}</strong>"? <br /><br />This action cannot be undone and will be saved immediately.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <button className="btn btn-secondary" onClick={cancelDelete} style={{ padding: '0.75rem 1.5rem', flex: 1 }}>Cancel</button>
                            <button className="btn btn-danger" onClick={confirmDelete} style={{ padding: '0.75rem 1.5rem', flex: 1 }}>Yes, Delete It</button>
                        </div>
                    </div>
                </div>
            )}

            <main className="admin-content full-width">
                <header className="admin-header">
                    <h1 className="text-gradient">Manage Products</h1>
                    <p className="admin-subtitle text-secondary">
                        Add new products, edit or remove existing ones. Changes sync directly to the database.
                    </p>
                </header>

                <section className="admin-form-container">
                    <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>
                    <form className="admin-form" onSubmit={handleSaveProduct}>
                        <div className="form-row">
                            <div className="flex-1 form-group">
                                <label className="form-label">Product Title *</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={title}
                                    onChange={e => setTitle(e.target.value)}
                                    placeholder="e.g. iPhone 15 Pro"
                                    required
                                />
                            </div>
                            <div className="flex-1 form-group">
                                <label className="form-label">Price (₹) *</label>
                                <input
                                    type="number"
                                    className="form-input"
                                    value={price}
                                    onChange={e => setPrice(e.target.value)}
                                    placeholder="e.g. 134900"
                                    min="0"
                                    required
                                />
                            </div>
                            <div className="flex-1 form-group">
                                <label className="form-label">Category *</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={category}
                                    onChange={e => setCategory(e.target.value)}
                                    placeholder="e.g. mobiles"
                                    list="category-suggestions"
                                    required
                                />
                                <datalist id="category-suggestions">
                                    {categories.map(cat => <option key={cat} value={cat} />)}
                                </datalist>
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="flex-1 form-group">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-input"
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                    placeholder="Product description..."
                                    rows="3"
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="flex-1 form-group">
                                <label className="form-label">Image URL / Local Path</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={image}
                                    onChange={e => setImage(e.target.value)}
                                    placeholder="e.g. /images/products/product-1.png"
                                />
                            </div>
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary">
                                {editingId ? "Update Product" : "Add Product"}
                            </button>
                            {editingId && (
                                <button type="button" className="btn btn-secondary" onClick={resetForm} style={{ marginLeft: '10px', backgroundColor: 'var(--bg-input)', color: 'white', border: 'none', padding: '0.75rem 2rem', borderRadius: 'var(--radius-md)' }}>
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </form>
                </section>

                <section className="admin-list-container">
                    <div className="list-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2>Current Products ({filteredProducts.length})</h2>
                        <select
                            className="form-input"
                            style={{ width: 'auto', minWidth: '200px' }}
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
                        >
                            <option value="All">All Categories</option>
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>

                    <div className="admin-product-grid">
                        {filteredProducts.map(product => (
                            <div key={product.id} className="admin-product-card">
                                <div className="apc-image-wrap">
                                    <img src={product.image} alt={product.title} onError={(e) => { e.target.src = "https://dummyimage.com/400x400/222222/ffffff&text=Image+Error" }} />
                                </div>
                                <div className="apc-info">
                                    <h4>{product.title}</h4>
                                    <div className="apc-meta">
                                        <span className="stock-badge good" style={{ textTransform: 'uppercase' }}>{product.category}</span>
                                        <span className="apc-price">₹{Number(product.price).toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="apc-actions" style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                                        <button type="button" className="btn btn-primary" onClick={() => handleEditClick(product)} style={{ padding: '0.4rem 0.8rem', flex: 1, fontSize: '0.9rem', cursor: 'pointer' }}>Edit</button>
                                        <button type="button" className="btn btn-danger" onClick={() => handleDeleteClick(product)} style={{ padding: '0.4rem 0.8rem', flex: 1, fontSize: '0.9rem', cursor: 'pointer' }}>Delete</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default ManageProducts;
