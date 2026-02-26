import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { StoreProvider } from './context/StoreContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Landing from './pages/Landing';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import ManageProducts from './pages/ManageProducts';
import CheckoutSuccess from './pages/CheckoutSuccess';
import OrderHistory from './pages/OrderHistory';

import './App.css';

// Protective wrapper that sends an unauthenticated user to the Landing page
const RequiresAuth = ({ children }) => {
  const { isAuthenticated, loading } = useContext(AuthContext);

  if (loading) return <div className="loading-state">Loading...</div>;

  if (!isAuthenticated) {
    return <Navigate to="/welcome" replace />;
  }

  return children;
};

// Component that handles the root "/" route.
// It decides where to send the user based on their authentication status and role.
const RootRedirect = () => {
  const { user, isAuthenticated, loading } = useContext(AuthContext);

  if (loading) return <div className="loading-state">Loading...</div>;

  if (!isAuthenticated) {
    return <Navigate to="/welcome" replace />;
  }

  if (user?.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }

  return <Navigate to="/products" replace />;
};

function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <Router>
          <div className="app-container">
            <Navbar />
            <main>
              <Routes>
                {/* Root Route - Decides where you go based on Auth State */}
                <Route path="/" element={<RootRedirect />} />

                {/* Public Routes */}
                <Route path="/welcome" element={<Landing />} />
                <Route path="/login" element={<Login />} />

                {/* Protected User Routes */}
                <Route
                  path="/products"
                  element={
                    <RequiresAuth>
                      <Home />
                    </RequiresAuth>
                  }
                />
                <Route
                  path="/cart"
                  element={
                    <RequiresAuth>
                      <Cart />
                    </RequiresAuth>
                  }
                />

                {/* Checkout & Orders Routes */}
                <Route
                  path="/checkout/success"
                  element={
                    <RequiresAuth>
                      <CheckoutSuccess />
                    </RequiresAuth>
                  }
                />
                <Route
                  path="/orders"
                  element={
                    <RequiresAuth>
                      <OrderHistory />
                    </RequiresAuth>
                  }
                />

                {/* Protected Admin Routes */}
                <Route
                  path="/admin"
                  element={
                    <RequiresAuth>
                      <ManageProducts />
                    </RequiresAuth>
                  }
                />

                {/* Catch All */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </StoreProvider>
    </AuthProvider>
  );
}

export default App;