  import React, { useState } from 'react';
import api from '../utils/api';

function Admin() {
  const [form, setForm] = useState({ name: '', url: '', currentPrice: '', desiredPrice: '', category: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products', form);
      alert('Product added!');
      setForm({ name: '', url: '', currentPrice: '', desiredPrice: '', category: '' });
    } catch (err) {
      alert('Error adding product');
    }
  };

  const handleSeed = async () => {
    try {
      await api.post('/products/seed');
      alert('Sample products added!');
    } catch (err) {
      alert('Error seeding data');
    }
  };

  const handleSeedAdmin = async () => {
    try {
      const res = await api.post('/auth/seed-admin');
      alert(`Admin created! Email: ${res.data.email}, Password: ${res.data.password}`);
    } catch (err) {
      alert('Error seeding admin: ' + err.response?.data?.error);
    }
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-body">
          <h3 className="card-title">Add New Product</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
            <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} required />
            <input name="url" placeholder="Product URL" value={form.url} onChange={handleChange} required />
            <input name="currentPrice" type="number" step="0.01" placeholder="Current Price" value={form.currentPrice} onChange={handleChange} required />
            <input name="desiredPrice" type="number" step="0.01" placeholder="Desired Price" value={form.desiredPrice} onChange={handleChange} required />
            <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
            <button type="submit" className="btn-primary">Add Product</button>
          </form>
        </div>
      </div>
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-body">
          <h3 className="card-title">Seed Sample Data</h3>
          <p className="card-text">Add sample products to test the app.</p>
          <button onClick={handleSeed} className="btn-secondary">Seed Data</button>
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h3 className="card-title">Seed Admin User</h3>
          <p className="card-text">Create an admin user for managing the app.</p>
          <button onClick={handleSeedAdmin} className="btn-secondary">Seed Admin</button>
        </div>
      </div>
    </div>
  );
}

export default Admin;
