import React from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

let ProductDetails = () => {
    
  let { id } = useParams();
  let { addToCart } = useCart();

  let product = products.find((p) => p.id == id);

  console.log("Viewing Product:", product);

  if (!product) {
    return <h2>Product Not Found!</h2>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} style={{ width: '200px' }} />
      <p>{product.description}</p>
      <h2>Price: ₹{product.price}</h2>
      
      <button 
        onClick={() => addToCart(product)}
        style={{ padding: '10px', background: 'orange', color: 'white', border: 'none', cursor: 'pointer' }}>
        ADD TO CART
      </button>
    </div>
  );
};

export default ProductDetails;