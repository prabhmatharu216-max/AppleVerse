
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Footer } from './components/Footer.jsx';
import { AIChatbot } from './components/AIChatbot.jsx';

import { Home } from './pages/Home.jsx';
import { Store } from './pages/Store.jsx';
import { CategoryPage } from './pages/CategoryPage.jsx';
import { ProductDetails } from './pages/ProductDetails.jsx';
import { Compare } from './pages/Compare.jsx';
import { Cart } from './pages/Cart.jsx';
import { Checkout } from './pages/Checkout.jsx';
import { OrderConfirmation } from './pages/OrderConfirmation.jsx';
import { Login } from './pages/Login.jsx';
import { Signup } from './pages/Signup.jsx';
import { Account } from './pages/Account.jsx';
import { Support } from './pages/Support.jsx';
import { AdminDashboard } from './pages/AdminDashboard.jsx';

export const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="apple-app-root">

            <Navbar />

            <main className="apple-main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/store" element={<Store />} />
                <Route path="/category/:category" element={<CategoryPage />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/compare" element={<Compare />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/account" element={<Account />} />
                <Route path="/support" element={<Support />} />
                <Route path="/admin" element={<AdminDashboard />} />
              </Routes>
            </main>

            <Footer />

            {/* Global AI Shopping Assistant */}
            <AIChatbot />

          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};
