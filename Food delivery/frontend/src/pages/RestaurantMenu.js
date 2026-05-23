import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

const RestaurantMenu = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurantAndMenu();
  }, [id]);

  const fetchRestaurantAndMenu = async () => {
    try {
      console.log('Fetching restaurant and menu for ID:', id);
      const [restaurantResponse, menuResponse] = await Promise.all([
        api.get(`/restaurants/${id}`),
        api.get(`/restaurants/${id}/menu`)
      ]);
      
      console.log('Restaurant response:', restaurantResponse.data);
      console.log('Menu response:', menuResponse.data);
      
      setRestaurant(restaurantResponse.data);
      setMenuItems(menuResponse.data);
    } catch (error) {
      console.error('Error fetching restaurant data:', error);
      console.error('Error details:', error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (foodItemId) => {
    if (!user || user.userType !== 'users') {
      navigate('/login');
      return;
    }

    try {
      await api.post(`/cart/add/${foodItemId}`);
      alert('Item added to cart!');
    } catch (error) {
      alert('Error adding item to cart: ' + (error.response?.data || error.message));
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!restaurant) {
    return <div className="text-center">Restaurant not found</div>;
  }

  return (
    <div>
      {/* Restaurant Header */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%', 
            background: 'rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            color: 'white',
            marginRight: '20px',
            fontWeight: '700'
          }}>
            {restaurant.name.charAt(0)}
          </div>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '8px' }}>{restaurant.name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span>⭐</span>
                <span>4.5</span>
              </span>
              <span>•</span>
              <span>25-30 min delivery</span>
            </div>
            <p style={{ opacity: '0.9', fontSize: '1rem' }}>
              {restaurant.description || 'Delicious food awaits you!'}
            </p>
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>📍</span>
            <span>{restaurant.address}</span>
          </div>
          {restaurant.phone && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>📞</span>
              <span>{restaurant.phone}</span>
            </div>
          )}
        </div>
      </div>

      {/* Menu Section */}
      <div className="text-center mb-20">
        <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#2c3e50', marginBottom: '8px' }}>
          🍽️ Our Menu
        </h2>
        <p style={{ color: '#6c757d' }}>Choose from our delicious selection of food items</p>
      </div>
      
      {menuItems.length === 0 ? (
        <div className="card text-center" style={{ padding: '60px 20px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🍽️</div>
          <h3 style={{ color: '#2c3e50', marginBottom: '12px' }}>Menu Coming Soon</h3>
          <p style={{ color: '#6c757d' }}>
            This restaurant is working on adding their menu items. Check back later!
          </p>
        </div>
      ) : (
        <div>
          {menuItems.map(item => (
            <div key={item.id} className="food-item">
              <div className="food-item-info" style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                  <h4 style={{ marginRight: '12px' }}>{item.name}</h4>
                  {item.category && (
                    <span style={{ 
                      background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
                      color: 'white',
                      padding: '4px 12px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {item.category}
                    </span>
                  )}
                </div>
                <p style={{ color: '#6c757d', marginBottom: '8px', lineHeight: '1.4' }}>
                  {item.description || 'Delicious and fresh food item'}
                </p>
                {item.imageUrl && (
                  <div style={{ 
                    width: '60px', 
                    height: '60px', 
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    marginTop: '8px'
                  }}>
                    🍕
                  </div>
                )}
              </div>
              <div className="food-item-price" style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#00b894', marginBottom: '12px' }}>
                  ${item.price}
                </div>
                <button 
                  onClick={() => addToCart(item.id)}
                  className="btn btn-success"
                  style={{ minWidth: '120px' }}
                >
                  + Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Action Buttons */}
      <div className="text-center mt-20">
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={() => navigate('/restaurants')} 
            className="btn btn-secondary"
          >
            ← Back to Restaurants
          </button>
          {user && user.userType === 'users' && (
            <button 
              onClick={() => navigate('/cart')} 
              className="btn btn-primary"
            >
              🛒 View Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RestaurantMenu;

