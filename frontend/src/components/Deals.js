import React, { useState, useEffect } from 'react';
import api from '../utils/api';

function Deals() {
  const [deals, setDeals] = useState([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('currentPrice');
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
    fetchDeals();
  }, []);

  const fetchDeals = async () => {
    try {
      const res = await api.get('/products/deals');
      setDeals(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredDeals = deals.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));

  // Sort filtered deals
  filteredDeals.sort((a, b) => {
    let aVal, bVal;
    if (sortBy === 'name') {
      aVal = a.name.toLowerCase();
      bVal = b.name.toLowerCase();
    } else if (sortBy === 'currentPrice') {
      aVal = parseFloat(a.currentPrice);
      bVal = parseFloat(b.currentPrice);
    } else if (sortBy === 'discount') {
      aVal = ((parseFloat(a.desiredPrice) - parseFloat(a.currentPrice)) / parseFloat(a.desiredPrice)) * 100;
      bVal = ((parseFloat(b.desiredPrice) - parseFloat(b.currentPrice)) / parseFloat(b.desiredPrice)) * 100;
    }
    if (sortOrder === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const handleAddToWishlist = async (productId) => {
    try {
      // Assuming user is logged in and token is set
      const userId = localStorage.getItem('userId'); // You'd need to store userId on login
      if (!userId) {
        alert('Please log in to add to wishlist');
        return;
      }
      await api.post('/wishlists', { user: userId, products: [productId] });
      alert('Added to wishlist!');
    } catch (err) {
      alert('Error adding to wishlist');
    }
  };

  return (
    <div>
      <h2>Deals</h2>
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-body">
          <h3 className="card-title">Search & Sort Deals</h3>
          <div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              placeholder="Search by name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ flex: 1, minWidth: '200px' }}
            />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Sort by Name</option>
              <option value="currentPrice">Sort by Current Price</option>
              <option value="discount">Sort by Discount %</option>
            </select>
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 'var(--spacing-md)', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {filteredDeals.map(d => {
          const discount = ((parseFloat(d.desiredPrice) - parseFloat(d.currentPrice)) / parseFloat(d.desiredPrice)) * 100;
          return (
            <div key={d._id} className="card">
              <div className="card-body">
                <h4 className="card-title">
                  <a href={d.url} target="_blank" rel="noopener noreferrer">{d.name}</a>
                </h4>
                <p className="card-text">Current Price: <strong>${d.currentPrice}</strong></p>
                <p className="card-text">Desired Price: ${d.desiredPrice}</p>
                <p className="card-text">Category: {d.category}</p>
                <p className="card-text">Discount: <strong>{discount.toFixed(1)}%</strong></p>
                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', flexWrap: 'wrap' }}>
                  <button onClick={() => handleAddToWishlist(d._id)} className="btn-secondary">Add to Wishlist</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {filteredDeals.length === 0 && <p>No deals found matching your criteria.</p>}
    </div>
  );
}

export default Deals;
