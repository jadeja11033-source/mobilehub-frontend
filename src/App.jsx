import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ProductList from './pages/ProductList';
import AdminDashboard from './pages/AdminDashboard';
import Register from './pages/Register';
import Login from './pages/Login';
import ProtectedRoute from './pages/ProtectedRoute';
import CartPage from './pages/CartPage'; 
import { CartProvider, useCart } from './CartContext'; 

// --- 1. Navbar Component ---
function Navbar() {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  
  // 🔥 Global Cart Context se data lena
  const { cart } = useCart(); 

  useEffect(() => {
    // Har bar route change hone par user details refresh karna
    const savedToken = localStorage.getItem('token');
    const savedUser = JSON.parse(localStorage.getItem('user'));
    setToken(savedToken);
    setUser(savedUser);
  }, [location]);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <nav style={{ 
      padding: '15px 30px', background: '#1a1a1a', color: 'white', 
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
    }}>
      <h2 style={{ margin: 0, color: '#646cff', cursor: 'pointer' }}>AuraMart</h2>
      
      <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '16px' }}>Home</Link>
        
        {/* ✅ FIX: Cart sirf tab dikhega jab user login (token) hoga */}
        {token && (
          <Link to="/cart" style={{ 
            color: 'white', 
            textDecoration: 'none', 
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
          }}>
            🛒 Cart 
            <span style={{ 
              background: '#646cff', 
              color: 'white', 
              padding: '2px 8px', 
              borderRadius: '10px', 
              fontSize: '12px' 
            }}>
              {cart.length}
            </span>
          </Link>
        )}
        
        {!token ? (
          <>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
            <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Register</Link>
          </>
        ) : (
          <>
            {/* Admin Panel Link */}
            {user?.role === 'admin' && (
              <Link to="/admin" style={{ 
                color: 'white', 
                textDecoration: 'none', 
                background: '#646cff', 
                padding: '6px 15px', 
                borderRadius: '5px',
                fontSize: '14px'
              }}>Admin Panel</Link>
            )}
            
            {/* Logout Button */}
            <button onClick={handleLogout} style={{ 
              background: '#ff4d4d', 
              color: 'white', 
              border: 'none', 
              padding: '6px 15px', 
              borderRadius: '5px', 
              cursor: 'pointer',
              fontWeight: 'bold'
            }}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

// --- 2. Main App Component ---
function App() {
  return (
    /* 🚀 STEP 1: Sabse bahar CartProvider taaki puri app ko data mile */
    <CartProvider> 
      <Router>
        <Navbar /> 
        
        <div style={{ padding: '20px', minHeight: '80vh' }}>
          <Routes>
            {/* 🏠 Home/Product Page */}
            <Route path="/" element={
              <ProtectedRoute>
                <ProductList />
              </ProtectedRoute>
            }/>
            
            {/* 🛠 Admin Dashboard */}
            <Route path="/admin" element={
              <ProtectedRoute adminOnly={true}>
                <AdminDashboard />
              </ProtectedRoute>
            } />

            {/* 🛒 Shopping Cart Page */}
            <Route path="/cart" element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            } />
            
            {/* 🔑 Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>

        {/* Footer (Optional) */}
        <footer style={{ textAlign: 'center', padding: '20px', color: '#888', fontSize: '14px' }}>
          © 2026 AuraMart - Best Accessories in Kaliyabid, Bhavnagar
        </footer>
      </Router>
    </CartProvider>
  );
}

export default App;