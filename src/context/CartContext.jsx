import React, { createContext, useState, useContext, useEffect } from 'react';

let CartContext = createContext();

export let CartProvider = ({ children }) => {
  
  let [cart, setCart] = useState(() => {
    let savedCart = localStorage.getItem("myCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

 
  useEffect(() => {
    console.log("Saving cart to storage...", cart);
    localStorage.setItem("myCart", JSON.stringify(cart));
  }, [cart]);

  let addToCart = (product) => {
    console.log("Adding:", product.title);
    setCart((prevCart) => [...prevCart, product]);
    alert("Item added!");
  };

  let removeFromCart = (productId) => {
    console.log("Removing ID:", productId);
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export let useCart = () => useContext(CartContext);