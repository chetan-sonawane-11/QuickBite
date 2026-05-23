import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.userType !== 'users') {
      return;
    }
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders/user');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    return `order-status status-${status.toLowerCase().replace('_', '-')}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (!user || user.userType !== 'users') {
    return (
      <div className="text-center">
        <h2>Access Denied</h2>
        <p>Please login as a customer to view your orders.</p>
        <Link to="/login" className="btn btn-primary">
          Login
        </Link>
      </div>
    );
  }

  if (loading) {
    return <div className="text-center">Loading orders...</div>;
  }

  return (
    <div>
      <h2>My Orders</h2>
      
      {orders.length === 0 ? (
        <div className="text-center">
          <p>You haven't placed any orders yet.</p>
          <Link to="/restaurants" className="btn btn-primary">
            Browse Restaurants
          </Link>
        </div>
      ) : (
        <div>
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <span className="order-number">Order #{order.orderNumber}</span>
                  <div className="order-status" className={getStatusClass(order.status)}>
                    {order.status.replace('_', ' ')}
                  </div>
                </div>
                <div>
                  <strong>${order.totalAmount}</strong>
                </div>
              </div>
              
              <div>
                <p><strong>Restaurant:</strong> {order.restaurant.name}</p>
                <p><strong>Delivery Address:</strong> {order.deliveryAddress}</p>
                <p><strong>Order Date:</strong> {formatDate(order.orderDate)}</p>
                {order.estimatedDeliveryTime && (
                  <p><strong>Estimated Delivery:</strong> {formatDate(order.estimatedDeliveryTime)}</p>
                )}
              </div>

              <div className="text-center mt-20">
                <Link 
                  to={`/orders/${order.id}/track`} 
                  className="btn btn-primary"
                >
                  Track Order
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;


