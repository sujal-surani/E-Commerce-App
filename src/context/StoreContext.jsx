import React, { createContext, useState, useEffect, useContext } from 'react';
import { initialProducts, mockUsers } from '../data';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

// Also providing Product state here since it's a simple app
export const ProductContext = createContext();

export const StoreProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [products, setProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);

    const [hasHydrated, setHasHydrated] = useState(false);

    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchProducts = async () => {
            const storedProducts = localStorage.getItem('ecommerce_products_v4');

            if (storedProducts) {
                try {
                    const parsed = JSON.parse(storedProducts);
                    // Compare stringified versions to detect any changes in existing products too
                    if (JSON.stringify(parsed) !== JSON.stringify(initialProducts)) {
                        setProducts(initialProducts);
                        localStorage.setItem('ecommerce_products_v4', JSON.stringify(initialProducts));
                    } else {
                        setProducts(parsed);
                    }
                } catch (e) {
                    setProducts(initialProducts);
                }
            } else {
                setProducts(initialProducts);
                localStorage.setItem('ecommerce_products_v4', JSON.stringify(initialProducts));
            }

            setLoadingProducts(false);
            setHasHydrated(true);
        };

        fetchProducts();

        // Listen for storage changes across tabs or login/logout sessions
        const handleStorageChange = (e) => {
            if (e.key === 'ecommerce_products_v4' && e.newValue) {
                try {
                    setProducts(JSON.parse(e.newValue));
                } catch (err) { }
            }
        };
        window.addEventListener('storage', handleStorageChange);

        const storedCart = localStorage.getItem('ecommerce_cart');
        if (storedCart) {
            try {
                setCart(JSON.parse(storedCart));
            } catch (e) { }
        }

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, [user]); // Re-run hydration when user logs in or out

    // Persist products when they change in Local Storage
    useEffect(() => {
        if (hasHydrated) {
            localStorage.setItem('ecommerce_products_v4', JSON.stringify(products));
        }
    }, [products, hasHydrated]);

    const syncToDisk = (newProducts) => {
        const currentUsers = JSON.parse(localStorage.getItem('ecommerce_users') || 'null');
        fetch('/api/saveData', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                products: newProducts,
                users: currentUsers || mockUsers
            })
        }).catch(err => console.error("Failed to sync to disk:", err));
    };

    // Persist cart when it changes
    useEffect(() => {
        localStorage.setItem('ecommerce_cart', JSON.stringify(cart));
    }, [cart]);


    // Cart Functions
    const addToCart = (product) => {
        setCart(prev => {
            const existingItem = prev.find(item => item.id === product.id);
            if (existingItem) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCart(prev => prev.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(productId);
            return;
        }
        setCart(prev => prev.map(item =>
            item.id === productId ? { ...item, quantity: newQuantity } : item
        ));
    };

    const clearCart = () => setCart([]);

    const getCartTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const getCartCount = () => {
        return cart.reduce((count, item) => count + item.quantity, 0);
    }

    // Product Functions (for Admin)
    const addProduct = (newProduct) => {
        const productWithId = { ...newProduct, id: Date.now() };
        const next = [...products, productWithId];
        setProducts(next);
        syncToDisk(next);
    };

    const updateProduct = (updatedProduct) => {
        const next = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
        setProducts(next);
        syncToDisk(next);
    };

    const deleteProduct = (productId) => {
        const next = products.filter(p => p.id !== productId);
        setProducts(next);
        syncToDisk(next);
        // Also remove from cart if deleted
        removeFromCart(productId);
    };

    const setAllProducts = (newProducts) => {
        setProducts(newProducts);
        syncToDisk(newProducts);
    };

    return (
        <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, setAllProducts }}>
            <CartContext.Provider value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                getCartTotal,
                getCartCount
            }}>
                {children}
            </CartContext.Provider>
        </ProductContext.Provider>
    );
};
