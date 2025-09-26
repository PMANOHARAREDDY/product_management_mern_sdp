import React, { useState } from 'react';
import api from '../utils/api';

function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [isRegister, setIsRegister] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const res = await api.post(endpoint, isRegister ? { ...form, username: form.email } : form);
      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
        // Fetch user details to get userId
        try {
          const userRes = await api.get('/auth/me');
          localStorage.setItem('userId', userRes.data._id);
        } catch (err) {
          console.error('Failed to fetch user details:', err);
        }
        onLogin(res.data.token);
      } else {
        alert('Registration successful, please login');
        setIsRegister(false);
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Error');
    }
  };

  return (
    <div className="card" style={{ maxWidth: '400px', margin: 'var(--spacing-xl) auto' }}>
      <div className="card-body">
        <h2 className="card-title" style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>{isRegister ? 'Register' : 'Login'}</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required className="form-control" />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required className="form-control" />
          <button type="submit" className="btn-primary">{isRegister ? 'Register' : 'Login'}</button>
        </form>
        <button onClick={() => setIsRegister(!isRegister)} className="btn-secondary" style={{ width: '100%', marginTop: 'var(--spacing-sm)' }}>
          {isRegister ? 'Already have an account? Login' : 'Need an account? Register'}
        </button>
      </div>
    </div>
  );
}

export default Login;
