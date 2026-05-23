import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const OrderTracking = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [eta, setEta] = useState(null);

  useEffect(() => {
    fetchOrder();
    // Simulate real-time ETA updates
    const interval = setInterval(updateETA, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, [id]);

  const fetchOrder = async () => {
    try {
      const response = await api.get(`/orders/${id}`);
      setOrder(response.data);
      calculateETA(response.data);
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateETA = (orderData) => {
    if (orderData.estimatedDeliveryTime) {
      const now = new Date();
      const deliveryTime = new Date(orderData.estimatedDeliveryTime);
      const diffMs = deliveryTime - now;
      
      if (diffMs > 0) {
        const diffMinutes = Math.ceil(diffMs / (1000 * 60));
        setEta(`${diffMinutes} minutes`);
      } else {
        setEta('Delivered');
      }
    }
  };

  const updateETA = () => {
    if (order) {
      calculateETA(order);
    }
  };

  const getStatusClass = (status) => {
    return `order-status status-${status.toLowerCase().replace('_', '-')}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return <div className="text-center">Loading order details...</div>;
  }

  if (!order) {
    return <div className="text-center">Order not found</div>;
  }

  return (
    <div>
      <h2>Order Tracking</h2>
      
      <div className="order-card">
        <div className="order-header">
          <div>
            <span className="order-number">Order #{order.orderNumber}</span>
            <div className={getStatusClass(order.status)}>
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

        <div className="tracking-info">
          <div className="eta">
            {eta ? `ETA: ${eta}` : 'Calculating ETA...'}
          </div>
          
          {order.deliveryPerson && (
            <div>
              <p><strong>Delivery Person:</strong> {order.deliveryPerson.name}</p>
              <p><strong>Phone:</strong> {order.deliveryPerson.phone}</p>
            </div>
          )}
          
          <div className="location">
            <p><strong>Delivery Location:</strong></p>
            <p>Latitude: {order.deliveryLatitude || 'N/A'}</p>
            <p>Longitude: {order.deliveryLongitude || 'N/A'}</p>
          </div>
        </div>

        <div className="text-center mt-20">
          <button 
            onClick={fetchOrder} 
            className="btn btn-primary"
          >
            Refresh Status
          </button>
        </div>
      </div>

      <div className="text-center mt-20">
        <button 
          onClick={() => window.history.back()} 
          className="btn btn-secondary"
        >
          Back to Orders
        </button>
      </div>
    </div>
  );
};

export default OrderTracking;


