import React, { useState, useEffect } from 'react';
import api from '../utils/api';

function Wishlist({ userId }) {
  const [wishlists, setWishlists] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ user: '', products: [] });
  const [selectedProducts, setSelectedProducts] = useState([]);

  useEffect(() => {
    if (userId) {
      setForm(prev => ({ ...prev, user: userId }));
      fetchWishlists();
      fetchProducts();
    }
  }, [userId]);

  const fetchWishlists = async () => {
    const res = await api.get('/wishlists');
    setWishlists(res.data);
  };

  const fetchProducts = async () => {
    const res = await api.get('/products');
    setProducts(res.data);
  };

  const handleProductSelect = (productId) => {
    if (selectedProducts.includes(productId)) {
      setSelectedProducts(selectedProducts.filter(id => id !== productId));
    } else {
      setSelectedProducts([...selectedProducts, productId]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.user) {
      alert('User ID is required');
      return;
    }
    await api.post('/wishlists', { user: form.user, products: selectedProducts });
    setForm({ user: userId, products: [] });
    setSelectedProducts([]);
    fetchWishlists();
  };

  const handleDelete = async (id) => {
    await api.delete(`/wishlists/${id}`);
    fetchWishlists();
  };

  const [searchProducts, setSearchProducts] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchProducts.toLowerCase()));

  // Sort filtered products
  filteredProducts.sort((a, b) => {
    let aVal, bVal;
    if (sortBy === 'name') {
      aVal = a.name.toLowerCase();
      bVal = b.name.toLowerCase();
    } else if (sortBy === 'currentPrice') {
      aVal = parseFloat(a.currentPrice);
      bVal = parseFloat(b.currentPrice);
    }
    if (sortOrder === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  return (
    <div>
      <h2>Wishlists</h2>
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-body">
          <h3 className="card-title">Create New Wishlist</h3>
          <div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
            <input
              placeholder="Search products..."
              value={searchProducts}
              onChange={(e) => setSearchProducts(e.target.value)}
              style={{ flex: 1, minWidth: '200px' }}
            />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Sort by Name</option>
              <option value="currentPrice">Sort by Price</option>
            </select>
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
          <div style={{ maxHeight: '200px', overflowY: 'scroll', border: '1px solid #ced4da', borderRadius: 'var(--border-radius)', padding: 'var(--spacing-sm)' }}>
            {filteredProducts.map(p => (
              <label key={p._id} style={{ display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                <input
                  type="checkbox"
                  checked={selectedProducts.includes(p._id)}
                  onChange={() => handleProductSelect(p._id)}
                  style={{ marginRight: 'var(--spacing-sm)' }}
                />
                <strong>{p.name}</strong> - ${p.currentPrice}
              </label>
            ))}
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: 'var(--spacing-md)' }}>Add Wishlist</button>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 'var(--spacing-md)', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {wishlists.map(w => (
          <div key={w._id} className="card">
            <div className="card-body">
              <h4 className="card-title">User: {w.user ? w.user.toString() : 'N/A'}</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {w.products.map(p => (
                  <li key={p._id} className="card-text">{p.name} - ${p.currentPrice}</li>
                ))}
              </ul>
              <button onClick={() => handleDelete(w._id)} className="btn-secondary">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
