import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

const DeliveryDashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState({
    latitude: '',
    longitude: ''
  });

  useEffect(() => {
    if (!user || user.userType !== 'delivery') {
      return;
    }
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await api.get(`/delivery/${user.id}/orders`);
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateLocation = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/delivery/${user.id}/location`, null, {
        params: {
          latitude: parseFloat(location.latitude),
          longitude: parseFloat(location.longitude)
        }
      });
      alert('Location updated successfully!');
    } catch (error) {
      alert('Error updating location: ' + (error.response?.data || error.message));
    }
  };

  const markAsDelivered = async (orderId) => {
    if (window.confirm('Mark this order as delivered?')) {
      try {
        await api.put(`/orders/${orderId}/delivered`);
        fetchOrders();
      } catch (error) {
        alert('Error marking order as delivered: ' + (error.response?.data || error.message));
      }
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude.toString(),
            longitude: position.coords.longitude.toString()
          });
        },
        (error) => {
          alert('Error getting location: ' + error.message);
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  if (!user || user.userType !== 'delivery') {
    return (
      <div className="text-center">
        <h2>Access Denied</h2>
        <p>Please login as a delivery person to access the dashboard.</p>
      </div>
    );
  }

  if (loading) {
    return <div className="text-center">Loading dashboard...</div>;
  }

  return (
    <div>
      <h2>Delivery Dashboard</h2>
      
      <div className="grid grid-2">
        <div className="card">
          <h3>Update Location</h3>
          <form onSubmit={updateLocation}>
            <div className="form-group">
              <label>Latitude</label>
              <input
                type="number"
                step="any"
                value={location.latitude}
                onChange={(e) => setLocation({...location, latitude: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Longitude</label>
              <input
                type="number"
                step="any"
                value={location.longitude}
                onChange={(e) => setLocation({...location, longitude: e.target.value})}
                required
              />
            </div>
            <button 
              type="button" 
              onClick={getCurrentLocation}
              className="btn btn-secondary"
              style={{ marginRight: '10px' }}
            >
              Get Current Location
            </button>
            <button type="submit" className="btn btn-primary">
              Update Location
            </button>
          </form>
        </div>

        <div className="card">
          <h3>Assigned Orders</h3>
          {orders.length === 0 ? (
            <p>No assigned orders</p>
          ) : (
            <div>
              {orders.map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <span className="order-number">Order #{order.orderNumber}</span>
                    <div className={`order-status status-${order.status.toLowerCase()}`}>
                      {order.status.replace('_', ' ')}
                    </div>
                  </div>
                  
                  <div>
                    <p><strong>Customer:</strong> {order.user?.name}</p>
                    <p><strong>Restaurant:</strong> {order.restaurant?.name}</p>
                    <p><strong>Total:</strong> ${order.totalAmount}</p>
                    <p><strong>Delivery Address:</strong> {order.deliveryAddress}</p>
                    <p><strong>Order Date:</strong> {new Date(order.orderDate).toLocaleString()}</p>
                  </div>

                  {order.status === 'OUT_FOR_DELIVERY' && (
                    <button 
                      onClick={() => markAsDelivered(order.id)}
                      className="btn btn-success"
                    >
                      Mark as Delivered
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="text-center mt-20">
        <button 
          onClick={fetchOrders} 
          className="btn btn-primary"
        >
          Refresh Orders
        </button>
      </div>
    </div>
  );
};

export default DeliveryDashboard;


