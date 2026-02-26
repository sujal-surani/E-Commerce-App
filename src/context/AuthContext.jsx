import React, { createContext, useState, useEffect } from 'react';
import { mockUsers } from '../data';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load users from storage or use initial mock data
        const storedUsers = localStorage.getItem('ecommerce_users');
        if (storedUsers) {
            try {
                setUsers(JSON.parse(storedUsers));
            } catch (e) {
                setUsers(mockUsers);
            }
        } else {
            setUsers(mockUsers);
            localStorage.setItem('ecommerce_users', JSON.stringify(mockUsers));
        }

        // Check local storage for existing session
        const storedUser = localStorage.getItem('ecommerce_user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user session");
            }
        }
        setLoading(false);
    }, []);

    const login = (username, password) => {
        // Find user from state array
        const foundUser = users.find(
            (u) => u.username === username && u.password === password
        );

        if (foundUser) {
            const { password, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            localStorage.setItem('ecommerce_user', JSON.stringify(userWithoutPassword));
            return { success: true, user: userWithoutPassword };
        }
        return { success: false, message: 'Invalid credentials' };
    };

    const signup = (username, password) => {
        // Check if username already exists
        if (users.some(u => u.username === username)) {
            return { success: false, message: 'Username already taken' };
        }

        const newUser = {
            id: Date.now(),
            username,
            password,
            role: 'user', // Default to normal user
            orders: []
        };

        const updatedUsers = [...users, newUser];
        setUsers(updatedUsers);
        localStorage.setItem('ecommerce_users', JSON.stringify(updatedUsers));

        // Sync to the local project file (index.js) via our custom Vite plugin
        const currentProducts = JSON.parse(localStorage.getItem('ecommerce_products_v4') || 'null');
        import('../data').then(({ initialProducts }) => {
            fetch('/api/saveData', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    products: currentProducts || initialProducts,
                    users: updatedUsers
                })
            }).catch(err => console.error("Failed to sync to disk:", err));
        });

        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('ecommerce_user');
    };

    const saveOrder = (order) => {
        if (!user) return { success: false, message: 'Not logged in' };

        // 1. Find user in the master users array
        const userIndex = users.findIndex(u => u.username === user.username);
        if (userIndex === -1) return { success: false, message: 'User not found' };

        // 2. Clone users array and update the specific user's orders
        const updatedUsers = [...users];
        const userToUpdate = { ...updatedUsers[userIndex] };

        // Ensure orders array exists (safeguard)
        if (!userToUpdate.orders) userToUpdate.orders = [];

        // Prepend new order so newest is first
        userToUpdate.orders = [order, ...userToUpdate.orders];
        updatedUsers[userIndex] = userToUpdate;

        // 3. Update local state
        setUsers(updatedUsers);
        localStorage.setItem('ecommerce_users', JSON.stringify(updatedUsers));

        // Update current session user specifically so UI updates immediately
        const { password, ...updatedUserSession } = userToUpdate;
        setUser(updatedUserSession);
        localStorage.setItem('ecommerce_user', JSON.stringify(updatedUserSession));

        // 4. Sync to disk (index.js)
        const currentProducts = JSON.parse(localStorage.getItem('ecommerce_products_v4') || 'null');
        import('../data').then(({ initialProducts }) => {
            fetch('/api/saveData', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    products: currentProducts || initialProducts,
                    users: updatedUsers
                })
            }).catch(err => console.error("Failed to sync to disk:", err));
        });

        return { success: true };
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, saveOrder, isAuthenticated: !!user, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
