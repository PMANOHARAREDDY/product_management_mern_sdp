
import React, { useState, useEffect } from 'react';
import api from '../utils/api';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [form, setForm] = useState({ name: '', url: '', currentPrice: '', desiredPrice: '', category: 'General' });
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showHistory, setShowHistory] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = products;
    if (search) {
      filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (filterCategory) {
      filtered = filtered.filter(p => p.category === filterCategory);
    }
    // Sort
    filtered.sort((a, b) => {
      let aVal, bVal;
      if (sortBy === 'name') {
        aVal = a.name.toLowerCase();
        bVal = b.name.toLowerCase();
      } else if (sortBy === 'currentPrice') {
        aVal = parseFloat(a.currentPrice);
        bVal = parseFloat(b.currentPrice);
      } else if (sortBy === 'desiredPrice') {
        aVal = parseFloat(a.desiredPrice);
        bVal = parseFloat(b.desiredPrice);
      }
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });
    setFilteredProducts(filtered);
  }, [products, search, filterCategory, sortBy, sortOrder]);

  const fetchProducts = async () => {
    const res = await api.get('/products');
    setProducts(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/products/${editingId}`, form);
      setEditingId(null);
    } else {
      await api.post('/products', form);
    }
    setForm({ name: '', url: '', currentPrice: '', desiredPrice: '', category: 'General' });
    fetchProducts();
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      url: product.url,
      currentPrice: product.currentPrice,
      desiredPrice: product.desiredPrice,
      category: product.category,
    });
    setEditingId(product._id);
  };

  const handleDelete = async (id) => {
    await api.delete(`/products/${id}`);
    fetchProducts();
  };

  const categories = [...new Set(products.map(p => p.category))];

  const handleSelectProduct = (id) => {
    if (selectedProducts.includes(id)) {
      setSelectedProducts(selectedProducts.filter(pid => pid !== id));
    } else {
      setSelectedProducts([...selectedProducts, id]);
    }
  };

  const handleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map(p => p._id));
    }
  };

  const handleBulkDelete = async () => {
    if (selectedProducts.length === 0) return;
    if (!confirm(`Delete ${selectedProducts.length} selected products?`)) return;
    await Promise.all(selectedProducts.map(id => api.delete(`/products/${id}`)));
    setSelectedProducts([]);
    fetchProducts();
  };

  return (
    <div>
      <h2>Products</h2>
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-body">
          <h3 className="card-title">Search & Filter</h3>
          <div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap', alignItems: 'center' }}>
            <input placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex: 1, minWidth: '200px' }} />
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              <option value="">All Categories</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Sort by Name</option>
              <option value="currentPrice">Sort by Current Price</option>
              <option value="desiredPrice">Sort by Desired Price</option>
            </select>
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>
      </div>
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-body">
          <h3 className="card-title">{editingId ? 'Edit Product' : 'Add New Product'}</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--spacing-md)', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
            <input name="url" placeholder="URL" value={form.url} onChange={handleChange} required />
            <input name="currentPrice" type="number" placeholder="Current Price" value={form.currentPrice} onChange={handleChange} required />
            <input name="desiredPrice" type="number" placeholder="Desired Price" value={form.desiredPrice} onChange={handleChange} required />
            <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
            <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Add'}</button>
          </form>
        </div>
      </div>
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-body">
          <h3 className="card-title">Bulk Actions</h3>
          <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
            <label>
              <input
                type="checkbox"
                checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                onChange={handleSelectAll}
              />
              Select All ({filteredProducts.length})
            </label>
            <button onClick={handleBulkDelete} className="btn-secondary" disabled={selectedProducts.length === 0}>
              Delete Selected ({selectedProducts.length})
            </button>
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 'var(--spacing-md)', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {filteredProducts.map(p => (
          <div key={p._id} className="card">
            <div className="card-body">
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
                <input
                  type="checkbox"
                  checked={selectedProducts.includes(p._id)}
                  onChange={() => handleSelectProduct(p._id)}
                  style={{ marginRight: 'var(--spacing-sm)' }}
                />
                <h4 className="card-title" style={{ margin: 0 }}><a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a></h4>
              </div>
              <p className="card-text">Current Price: ${p.currentPrice}</p>
              <p className="card-text">Desired Price: ${p.desiredPrice}</p>
              <p className="card-text">Category: {p.category}</p>
              <div style={{ display: 'flex', gap: 'var(--spacing-sm)', flexWrap: 'wrap' }}>
                <button onClick={() => handleEdit(p)} className="btn-secondary">Edit</button>
                <button onClick={() => handleDelete(p._id)} className="btn-secondary">Delete</button>
                <button onClick={() => setShowHistory(showHistory === p._id ? null : p._id)} className="btn-secondary">Show History</button>
              </div>
              {showHistory === p._id && (
                <ul style={{ marginTop: 'var(--spacing-md)' }}>
                  {p.priceHistory.map((h, idx) => (
                    <li key={idx}>${h.price} on {new Date(h.date).toLocaleDateString()}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
