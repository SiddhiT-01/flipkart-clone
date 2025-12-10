import React, { createContext, useState, useContext, useEffect } from 'react';

let AuthContext = createContext();

export let AuthProvider = ({ children }) => {
 
  let [user, setUser] = useState(() => {
    let savedUser = localStorage.getItem("myUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (user) {
      console.log("Saving user to storage");
      localStorage.setItem("myUser", JSON.stringify(user));
    } else {
      console.log("Removing user from storage");
      localStorage.removeItem("myUser");
    }
  }, [user]);

  let login = (email) => {
    setUser({ email: email, name: "Flipkart User" });
  };

  let logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export let useAuth = () => useContext(AuthContext);