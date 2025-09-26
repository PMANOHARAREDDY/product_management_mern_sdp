import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { jwtDecode as jwt_decode } from 'jwt-decode';
import ProductList from './components/ProductList';
import Wishlist from './components/Wishlist';
import Chatbot from './components/Chatbot';
import Login from './components/Login';
import Notifications from './components/Notifications';
import Profile from './components/Profile';
import Deals from './components/Deals';
import Admin from './components/Admin';
import Users from './components/Users';
import api from './utils/api';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(null);
  const decoded = token ? jwt_decode(token) : null;
  const userId = decoded ? decoded.id : null;

  useEffect(() => {
    if (token) {
      fetchUser();
    }
  }, [token]);

  const fetchUser = async () => {
    try {
      const res = await api.get('/auth/me');
      setUser(res.data);
    } catch (err) {
      console.error('Failed to fetch user:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    setToken(null);
    setUser(null);
  };

  if (!token) {
    return <Login onLogin={setToken} />;
  }

  return (
    <Router>
      <div className="App">
        <nav>
          <div className="nav-logo">
            <h2>Price Tracker</h2>
          </div>
          <ul>
            {user && user.role === 'admin' ? (
              <>
                <li><Link to="/admin">Admin</Link></li>
                <li><Link to="/users">Users</Link></li>
                <li><Link to="/profile">Profile</Link></li>
                <li><button onClick={handleLogout}>Logout</button></li>
              </>
            ) : (
              <>
                <li><Link to="/">Products</Link></li>
                <li><Link to="/deals">Deals</Link></li>
                <li><Link to="/wishlist">Wishlist</Link></li>
                <li><Link to="/notifications">Notifications</Link></li>
                <li><Link to="/profile">Profile</Link></li>
                <li><Link to="/chatbot">Chatbot</Link></li>
                <li><button onClick={handleLogout}>Logout</button></li>
              </>
            )}
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/wishlist" element={<Wishlist userId={userId} />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile userId={userId} />} />
          <Route path="/chatbot" element={<Chatbot />} />
          {user && user.role === 'admin' && (
            <>
              <Route path="/admin" element={<Admin />} />
              <Route path="/users" element={<Users />} />
            </>
          )}
        </Routes>
        <footer>
          <p>&copy; 2023 Price Tracker App. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
