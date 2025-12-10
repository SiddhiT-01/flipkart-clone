import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import '../App.css';

let Home = () => {
  let [searchTerm, setSearchTerm] = useState("");

  let filteredProducts = products.filter((product) => 
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ background: '#f1f3f6', minHeight: '100vh' }}>
      
      {/* Product Grid */}
      <div className="product-container">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p style={{ color: 'green', fontWeight: 'bold' }}>₹{product.price}</p>
            <p style={{ fontSize: '12px', color: '#878787' }}>{product.category}</p>
            
            <Link to={`/product/${product.id}`}>
              <button className="view-btn">
                View Details
              </button>
            </Link>
          </div>
        ))}

        {filteredProducts.length === 0 && <h3>No products found!</h3>}
      </div>
    </div>
  );
};

export default Home;