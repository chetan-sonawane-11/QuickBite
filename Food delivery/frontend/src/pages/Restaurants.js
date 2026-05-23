import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState({
    location: '',
    keyword: ''
  });

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const params = new URLSearchParams();
      if (searchParams.location) params.append('location', searchParams.location);
      if (searchParams.keyword) params.append('keyword', searchParams.keyword);
      
      const response = await api.get(`/restaurants?${params.toString()}`);
      setRestaurants(response.data);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    fetchRestaurants();
  };

  const handleInputChange = (e) => {
    setSearchParams({
      ...searchParams,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-20">
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#2c3e50', marginBottom: '16px' }}>
          🍽️ Discover Amazing Restaurants
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#6c757d' }}>
          Find your favorite food from the best restaurants in your area
        </p>
      </div>
      
      <div className="search-container">
        <form onSubmit={handleSearch}>
          <div className="search-form">
            <div className="form-group">
              <label>📍 Location</label>
              <input
                type="text"
                name="location"
                value={searchParams.location}
                onChange={handleInputChange}
                placeholder="Enter your city or area..."
              />
            </div>
            <div className="form-group">
              <label>🔍 Search</label>
              <input
                type="text"
                name="keyword"
                value={searchParams.keyword}
                onChange={handleInputChange}
                placeholder="Search by restaurant name or cuisine..."
              />
            </div>
            <button type="submit" className="btn btn-primary">
              🔍 Search
            </button>
          </div>
        </form>
      </div>

      <div className="grid grid-2">
        {restaurants.map(restaurant => (
          <div key={restaurant.id} className="restaurant-card">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ 
                width: '60px', 
                height: '60px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                color: 'white',
                marginRight: '16px',
                fontWeight: '700'
              }}>
                {restaurant.name.charAt(0)}
              </div>
              <div>
                <h3 style={{ marginBottom: '4px' }}>{restaurant.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: '#fdcb6e', fontSize: '1.2rem' }}>⭐</span>
                  <span style={{ color: '#6c757d', fontSize: '14px' }}>4.5 • 25-30 min</span>
                </div>
              </div>
            </div>
            
            <p style={{ color: '#6c757d', marginBottom: '16px', lineHeight: '1.5' }}>
              {restaurant.description || 'Delicious food awaits you at this amazing restaurant!'}
            </p>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ marginRight: '8px', color: '#6c757d' }}>📍</span>
                <span style={{ color: '#2c3e50', fontSize: '14px' }}>{restaurant.address}</span>
              </div>
              {restaurant.phone && (
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span style={{ marginRight: '8px', color: '#6c757d' }}>📞</span>
                  <span style={{ color: '#2c3e50', fontSize: '14px' }}>{restaurant.phone}</span>
                </div>
              )}
            </div>
            
            <Link 
              to={`/restaurants/${restaurant.id}/menu`} 
              className="btn btn-primary"
            >
              🍽️ View Menu
            </Link>
          </div>
        ))}
      </div>

      {restaurants.length === 0 && (
        <div className="card text-center" style={{ padding: '60px 20px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🔍</div>
          <h3 style={{ color: '#2c3e50', marginBottom: '12px' }}>No restaurants found</h3>
          <p style={{ color: '#6c757d', marginBottom: '24px' }}>
            Try adjusting your search criteria or location
          </p>
          <button 
            onClick={() => {
              setSearchParams({ location: '', keyword: '' });
              fetchRestaurants();
            }}
            className="btn btn-primary"
          >
            Show All Restaurants
          </button>
        </div>
      )}
    </div>
  );
};

export default Restaurants;

