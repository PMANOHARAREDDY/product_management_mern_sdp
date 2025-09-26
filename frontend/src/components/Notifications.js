import React, { useState, useEffect } from 'react';
import api from '../utils/api';

function Notifications() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const res = await api.get('/alerts');
      setAlerts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.put(`/alerts/${id}/read`);
      fetchAlerts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Notifications</h2>
      <ul>
        {alerts.map(a => (
          <li key={a._id} style={{ textDecoration: a.isRead ? 'line-through' : 'none' }}>
            {a.message} - {new Date(a.createdAt).toLocaleDateString()}
            {!a.isRead && <button onClick={() => markAsRead(a._id)}>Mark as Read</button>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Notifications;
