import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import CategoriesPage from './pages/CategoriesPage';
import AboutPage from './pages/AboutPage';
import WishlistPage from './pages/WishlistPage';
import AccountPage from './pages/AccountPage';
import { useCart } from './hooks/useCart';

function App() {
  const { cartItems, cartCount, cartTotal, addToCart, updateQuantity, removeFromCart, clearCart } = useCart();

  const handleAddToCart = useCallback((productId: string, quantity = 1) => {
    addToCart(productId, quantity);
  }, [addToCart]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar cartCount={cartCount} />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage onAddToCart={handleAddToCart} />} />
              <Route path="/shop" element={<ShopPage onAddToCart={handleAddToCart} />} />
              <Route path="/product/:slug" element={<ProductDetailPage onAddToCart={handleAddToCart} />} />
              <Route path="/cart" element={
                <CartPage
                  cartItems={cartItems}
                  cartTotal={cartTotal}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                  onClear={clearCart}
                />
              } />
              <Route path="/checkout" element={
                <CheckoutPage
                  cartItems={cartItems}
                  cartTotal={cartTotal}
                  onClearCart={clearCart}
                />
              } />
              <Route path="/categories" element={<CategoriesPage onAddToCart={handleAddToCart} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/account" element={<AccountPage />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
