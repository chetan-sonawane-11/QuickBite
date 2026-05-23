import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <div className="hero">
        <div className="container">
          <h1>🍕 Delicious Food, Delivered Fast</h1>
          <p>Order from your favorite restaurants and get it delivered to your doorstep in minutes</p>
          <div style={{ marginTop: '40px' }}>
            {user ? (
              <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/restaurants" className="btn btn-primary">
                  🍽️ Browse Restaurants
                </Link>
                {user.userType === 'users' && (
                  <>
                    <Link to="/cart" className="btn btn-outline">
                      🛒 View Cart
                    </Link>
                    <Link to="/orders" className="btn btn-outline">
                      📱 My Orders
                    </Link>
                  </>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/register" className="btn btn-primary">
                  Get Started
                </Link>
                <Link to="/login" className="btn btn-outline">
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container">
        <div className="text-center mb-20">
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#2c3e50', marginBottom: '16px' }}>
            Why Choose Us?
          </h2>
          <p style={{ fontSize: '1.2rem', color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
            Experience the best food delivery service with lightning-fast delivery and amazing restaurants
          </p>
        </div>

        <div className="grid grid-3">
          <div className="feature-card">
            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🍕</div>
            <h3>Browse Restaurants</h3>
            <p>Discover amazing restaurants near you with our curated selection of the best local eateries</p>
            <Link to="/restaurants" className="btn btn-primary">
              Explore Now
            </Link>
          </div>

          <div className="feature-card">
            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🛒</div>
            <h3>Easy Ordering</h3>
            <p>Add items to cart and checkout easily with our intuitive interface and secure payment system</p>
            {user && user.userType === 'users' ? (
              <Link to="/cart" className="btn btn-primary">
                View Cart
              </Link>
            ) : (
              <Link to="/login" className="btn btn-primary">
                Login to Order
              </Link>
            )}
          </div>

          <div className="feature-card">
            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>📱</div>
            <h3>Real-time Tracking</h3>
            <p>Track your orders in real-time with live updates and estimated delivery times</p>
            {user && user.userType === 'users' ? (
              <Link to="/orders" className="btn btn-primary">
                Track Orders
              </Link>
            ) : (
              <Link to="/login" className="btn btn-primary">
                Login to Track
              </Link>
            )}
          </div>
        </div>

        {/* Stats Section */}
        <div className="card" style={{ marginTop: '60px', textAlign: 'center' }}>
          <div className="grid grid-4" style={{ marginBottom: '40px' }}>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#ff6b6b', marginBottom: '8px' }}>500+</div>
              <div style={{ color: '#6c757d', fontWeight: '600' }}>Restaurants</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#00b894', marginBottom: '8px' }}>10K+</div>
              <div style={{ color: '#6c757d', fontWeight: '600' }}>Happy Customers</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#74b9ff', marginBottom: '8px' }}>50K+</div>
              <div style={{ color: '#6c757d', fontWeight: '600' }}>Orders Delivered</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#fdcb6e', marginBottom: '8px' }}>4.8★</div>
              <div style={{ color: '#6c757d', fontWeight: '600' }}>Average Rating</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        {!user && (
          <div className="card text-center" style={{ marginTop: '40px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '16px' }}>
              Ready to Get Started?
            </h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '30px', opacity: '0.9' }}>
              Join thousands of satisfied customers and start ordering delicious food today
            </p>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-primary" style={{ background: 'white', color: '#667eea' }}>
                Sign Up Now
              </Link>
              <Link to="/login" className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }}>
                Already Have Account?
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;

