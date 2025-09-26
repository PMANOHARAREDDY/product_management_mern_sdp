import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { jwtDecode as jwt_decode } from 'jwt-decode';
import ProductList from './components/ProductList';
import Wishlist from './components/Wishlist';
import Chatbot from './components/Chatbot';
import Login from './components/Login';
import Notifications from './components/Notifications';
import Profile from './components/Profile';
import Deals from './components/Deals';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const decoded = token ? jwt_decode(token) : null;
  const userId = decoded ? decoded.id : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  if (!token) {
    return <Login onLogin={setToken} />;
  }

  return (
    <Router>
      <div className="App">
        <nav>
          <ul>
            <li><Link to="/">Products</Link></li>
            <li><Link to="/deals">Deals</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
            <li><Link to="/notifications">Notifications</Link></li>
            <li><Link to="/profile">Profile</Link></li>
            <li><Link to="/chatbot">Chatbot</Link></li>
            <li><button onClick={handleLogout}>Logout</button></li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/wishlist" element={<Wishlist userId={userId} />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile userId={userId} />} />
          <Route path="/chatbot" element={<Chatbot />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
