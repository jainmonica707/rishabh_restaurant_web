import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, ChevronRight, Leaf } from 'lucide-react';
import { menuData } from './data';
import './index.css';

// --- Shared State & Context ---
// For a small app, we can pass props or use Context. We'll use props here.

// --- Components ---

const Navbar = ({ cartCount, openCart }) => {
  return (
    <nav>
      <div className="container nav-container">
        <Link to="/" className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Leaf size={24} color="var(--accent)" />
          Earth & Eats
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/menu" className="nav-link">Menu</Link>
          <button className="nav-link" onClick={openCart} style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute', top: '-8px', right: '-12px',
                background: 'var(--accent)', color: '#fff', fontSize: '10px',
                width: '18px', height: '18px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'
              }}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer>
    <div className="container">
      <div className="footer-logo">
        <Leaf size={32} style={{ margin: '0 auto 10px', display: 'block' }} />
        Earth & Eats
      </div>
      <p className="footer-text">Pure Vegetarian Culinary Experience</p>
      <p className="footer-text" style={{ marginTop: '1rem', fontSize: '0.8rem' }}>
        &copy; 2026 Earth & Eats. Nungambakkam, Chennai.
      </p>
    </div>
  </footer>
);

const CartDrawer = ({ isOpen, closeCart, cart, removeFromCart }) => {
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className="cart-overlay"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.div 
            className="cart-drawer"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="cart-header">
              <h2>Your Basket</h2>
              <button onClick={closeCart}><X size={24} color="var(--text-primary)" /></button>
            </div>
            
            <div className="cart-items">
              {cart.length === 0 ? (
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>Your basket is empty.</p>
              ) : (
                cart.map(item => (
                  <motion.div layout key={item.id} className="cart-item">
                    <div>
                      <div className="cart-item-title">{item.name}</div>
                      <div className="cart-item-qty">Qty: {item.quantity} × ₹{item.price}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ fontWeight: '600' }}>₹{item.price * item.quantity}</span>
                      <button onClick={() => removeFromCart(item.id)} style={{ color: '#d9534f', fontSize: '0.85rem' }}>Remove</button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
              <button 
                className="checkout-btn" 
                disabled={cart.length === 0}
                onClick={handleCheckout}
                style={{ opacity: cart.length === 0 ? 0.5 : 1 }}
              >
                Proceed to Checkout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Pages ---

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4 }}
    className="page"
  >
    {children}
  </motion.div>
);

const Home = () => {
  return (
    <PageTransition>
      <section className="hero">
        <div className="hero-bg" />
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h1 className="hero-title">Nature's Bounty,<br/>Served Elegantly.</h1>
            <p className="hero-subtitle">
              Discover a pure vegetarian sanctuary in Chennai. From vibrant Asian bowls to rich North Indian curries, entirely plant-based and crafted with mindfulness.
            </p>
            <Link to="/menu" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              Explore Menu <ChevronRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

const Menu = ({ addToCart }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'North Indian Veg', 'Continental Veg', 'Chinese Veg', 'Japanese Veg', 'Thai Veg', 'Asian Veg'];

  const filteredMenu = filter === 'All' ? menuData : menuData.filter(item => item.cuisine === filter);

  return (
    <PageTransition>
      <div className="container" style={{ paddingBottom: '4rem' }}>
        <div className="section-header">
          <h1 className="section-title">Our Menu</h1>
          <p style={{ color: 'var(--text-secondary)' }}>100% Pure Vegetarian Culinary Art</p>
        </div>

        <div className="filters">
          {categories.map(cat => (
            <button 
              key={cat}
              className={`btn-outline ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="menu-grid">
          <AnimatePresence>
            {filteredMenu.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="menu-card"
              >
                <div className="card-img-wrapper">
                  <img src={item.image} alt={item.name} className="card-img" loading="lazy" />
                </div>
                <div className="card-content">
                  <div className="card-header">
                    <h3 className="card-title">{item.name}</h3>
                    <span className="card-price">₹{item.price}</span>
                  </div>
                  <p className="card-desc">{item.description}</p>
                  <button className="card-btn" onClick={() => addToCart(item)}>
                    Add to Basket
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </PageTransition>
  );
};

const Checkout = ({ cart, setCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const navigate = useNavigate();

  const handleOrder = (e) => {
    e.preventDefault();
    alert("Thank you! Your pure veg feast from Earth & Eats is being prepared and will be delivered shortly in Chennai.");
    setCart([]);
    navigate('/');
  };

  return (
    <PageTransition>
      <div className="container" style={{ maxWidth: '800px', paddingBottom: '4rem' }}>
        <h1 className="section-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>Checkout</h1>
        
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>Your basket is currently empty.</p>
            <Link to="/menu" className="btn-primary">Back to Menu</Link>
          </div>
        ) : (
          <div style={{ background: '#fff', padding: '3rem', borderRadius: '8px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)' }}>
            <h3 style={{ marginBottom: '1.5rem', fontFamily: "'Playfair Display', serif", fontSize: '1.5rem' }}>Order Summary</h3>
            <div style={{ marginBottom: '2rem' }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', paddingBottom: '0.5rem', borderBottom: '1px dashed var(--border-color)' }}>
                  <span>{item.quantity} × {item.name}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--accent)' }}>
                <span>Total to Pay</span>
                <span>₹{total}</span>
              </div>
            </div>

            <form onSubmit={handleOrder} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem' }}>Delivery Details</h3>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Full Name</label>
                <input required type="text" style={{ width: '100%', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '4px', background: 'var(--bg-primary)' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Chennai Address</label>
                <textarea required rows="3" style={{ width: '100%', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '4px', background: 'var(--bg-primary)' }}></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: '1rem', padding: '1.2rem' }}>Place Order</button>
            </form>
          </div>
        )}
      </div>
    </PageTransition>
  );
};

// --- App Root ---

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true); // Auto open cart to show feedback
  };

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  return (
    <Router>
      <Navbar cartCount={cartCount} openCart={() => setIsCartOpen(true)} />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        closeCart={() => setIsCartOpen(false)} 
        cart={cart}
        removeFromCart={removeFromCart}
      />

      {/* AnimatePresence for route transitions is complex with React Router v6 unless we use a custom location wrapper. 
          For simplicity, the PageTransition component handles basic mount animations. */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu addToCart={addToCart} />} />
        <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
