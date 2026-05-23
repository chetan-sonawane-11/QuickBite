import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

const Cart = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  useEffect(() => {
    if (!user || user.userType !== 'users') {
      navigate('/login');
      return;
    }
    fetchCartItems();
  }, [user, navigate]);

  const fetchCartItems = async () => {
    try {
      const response = await api.get('/cart');
      setCartItems(response.data);
    } catch (error) {
      console.error('Error fetching cart items:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (foodItemId, newQuantity) => {
    try {
      await api.put(`/cart/update/${foodItemId}?quantity=${newQuantity}`);
      fetchCartItems();
    } catch (error) {
      alert('Error updating quantity: ' + (error.response?.data || error.message));
    }
  };

  const removeItem = async (foodItemId) => {
    try {
      await api.delete(`/cart/remove/${foodItemId}`);
      fetchCartItems();
    } catch (error) {
      alert('Error removing item: ' + (error.response?.data || error.message));
    }
  };

  const clearCart = async () => {
    try {
      await api.delete('/cart/clear');
      fetchCartItems();
    } catch (error) {
      alert('Error clearing cart: ' + (error.response?.data || error.message));
    }
  };

  const checkout = async () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const deliveryAddress = prompt('Enter delivery address:');
    if (!deliveryAddress) return;

    setCheckoutLoading(true);
    try {
      const response = await api.post('/orders/checkout', null, {
        params: { deliveryAddress }
      });
      
      alert('Order placed successfully! Order ID: ' + response.data.orderNumber);
      navigate('/orders');
    } catch (error) {
      alert('Error placing order: ' + (error.response?.data || error.message));
    } finally {
      setCheckoutLoading(false);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (parseFloat(item.foodItem.price) * item.quantity);
    }, 0).toFixed(2);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center">
        <div className="card" style={{ padding: '80px 20px', maxWidth: '500px', margin: '0 auto' }}>
          <div style={{ fontSize: '5rem', marginBottom: '24px' }}>🛒</div>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#2c3e50', marginBottom: '16px' }}>
            Your Cart is Empty
          </h2>
          <p style={{ color: '#6c757d', marginBottom: '32px', fontSize: '1.1rem' }}>
            Add some delicious food items to get started!
          </p>
          <button 
            onClick={() => navigate('/restaurants')} 
            className="btn btn-primary"
          >
            🍽️ Browse Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-20">
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#2c3e50', marginBottom: '8px' }}>
          🛒 Your Cart
        </h1>
        <p style={{ color: '#6c757d', fontSize: '1.1rem' }}>
          Review your items and proceed to checkout
        </p>
      </div>
      
      <div className="card">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info" style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ 
                  width: '50px', 
                  height: '50px', 
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  color: 'white',
                  marginRight: '16px',
                  fontWeight: '700'
                }}>
                  🍕
                </div>
                <div>
                  <h4 style={{ marginBottom: '4px' }}>{item.foodItem.name}</h4>
                  <p style={{ color: '#6c757d', fontSize: '14px', marginBottom: '4px' }}>
                    {item.foodItem.description}
                  </p>
                  <p style={{ color: '#2c3e50', fontSize: '14px', fontWeight: '600' }}>
                    From: {item.foodItem.restaurant.name}
                  </p>
                </div>
              </div>
            </div>
            <div className="cart-item-controls">
              <div style={{ textAlign: 'right', marginBottom: '12px' }}>
                <div style={{ fontSize: '1.3rem', fontWeight: '700', color: '#00b894' }}>
                  ${item.foodItem.price}
                </div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>
                  per item
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button 
                  onClick={() => updateQuantity(item.foodItem.id, item.quantity - 1)}
                  className="quantity-btn"
                >
                  −
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.foodItem.id, item.quantity + 1)}
                  className="quantity-btn"
                >
                  +
                </button>
                <button 
                  onClick={() => removeItem(item.foodItem.id)}
                  className="btn btn-danger"
                  style={{ marginLeft: '12px', padding: '8px 16px', fontSize: '14px' }}
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Order Summary</h3>
          <div style={{ fontSize: '2rem', fontWeight: '800' }}>
            ${calculateTotal()}
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Items ({cartItems.length})</span>
            <span>${calculateTotal()}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Delivery Fee</span>
            <span>$2.99</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Tax</span>
            <span>${(parseFloat(calculateTotal()) * 0.1).toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '1.1rem', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '8px' }}>
            <span>Total</span>
            <span>${(parseFloat(calculateTotal()) + 2.99 + (parseFloat(calculateTotal()) * 0.1)).toFixed(2)}</span>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={clearCart} 
            className="btn btn-outline"
            style={{ borderColor: 'white', color: 'white' }}
          >
            Clear Cart
          </button>
          <button 
            onClick={checkout} 
            className="btn btn-primary"
            disabled={checkoutLoading}
            style={{ background: 'white', color: '#667eea', minWidth: '150px' }}
          >
            {checkoutLoading ? '⏳ Processing...' : '💳 Checkout Now'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

