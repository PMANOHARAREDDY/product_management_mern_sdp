import React, { useState, useEffect } from 'react';
import api from '../utils/api';

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      // Assuming a /auth/users route for admins
      const res = await api.get('/auth/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>End Users</h2>
      <div style={{ display: 'grid', gap: 'var(--spacing-md)', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {users.map(u => (
          <div key={u._id} className="card">
            <div className="card-body">
              <h4 className="card-title">{u.username}</h4>
              <p className="card-text">Email: {u.email}</p>
              <p className="card-text">Role: {u.role}</p>
              <p className="card-text">Joined: {new Date(u.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;
