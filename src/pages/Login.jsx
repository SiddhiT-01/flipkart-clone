import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

let Login = () => {
  let [email, setEmail] = useState('');
  let { login } = useAuth();
  let navigate = useNavigate();

  let handleSubmit = (event) => {
    event.preventDefault(); 
    console.log("Submitting form with email:", email);
    
    if (email !== "") {
      login(email);
      navigate('/'); 
    } else {
      alert("Please enter an email!");
    }
  };

  return (
    <div style={{ padding: '50px', width: '300px', margin: 'auto' }}>
      <h2>Login / Register</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          placeholder="Enter your email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
        />
        <button type="submit" style={{ width: '100%', padding: '10px', background: 'blue', color: 'white' }}>
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;