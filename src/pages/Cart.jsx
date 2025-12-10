import React from 'react';
import { useCart } from '../context/CartContext';

let Cart = () => {
  let { cart, removeFromCart } = useCart();


  let total = cart.reduce((sum, item) => sum + item.price, 0);

  console.log("Cart Items:", cart);

  if (cart.length === 0) {
    return <h2 style={{ padding: '20px' }}>Cart is Empty</h2>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Your Cart</h1>
      
      {cart.map((item, index) => (
        <div key={index} style={{ borderBottom: '1px solid #ccc', padding: '10px', display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <h3>{item.title}</h3>
            <p>₹{item.price}</p>
          </div>
          <button 
            onClick={() => removeFromCart(item.id)}
            style={{ background: 'red', color: 'white', height: '30px' }}>
            Remove
          </button>
        </div>
      ))}

      <h2 style={{ marginTop: '20px' }}>Total Amount: ₹{total}</h2>
    </div>
  );
};

export default Cart;