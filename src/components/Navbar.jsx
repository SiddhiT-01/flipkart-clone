import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import '../App.css';

let Navbar = () => {
  let { cart } = useCart();
  let { user, logout } = useAuth();

  return (
    <nav className="navbar">
      {/* Logo */}
      <Link to="/" style={{ fontSize: '24px', fontWeight: 'bold', fontStyle: 'italic' }}>
        FlipkartClone
      </Link>
      
      {/* Search Bar (Simple Visual Only) */}
      <input 
        type="text" 
        placeholder="Search for products, brands and more"
        style={{ padding: '8px', width: '400px', borderRadius: '2px', border: 'none' }}
      />

      {/* Links */}
      <div className="nav-links">
        {!user ? (
          <Link to="/login"><button className="login-btn">Login</button></Link>
        ) : (
          <button onClick={logout} className="login-btn">Logout</button>
        )}

        <Link to="/cart" style={{ fontWeight: 'bold' }}>
          Cart ({cart.length})
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;