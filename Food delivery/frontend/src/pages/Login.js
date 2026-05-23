import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'users'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(formData.email, formData.password, formData.userType);
    
    if (result.success) {
      if (formData.userType === 'users') {
        navigate('/restaurants');
      } else if (formData.userType === 'restaurants') {
        navigate('/restaurant/dashboard');
      } else if (formData.userType === 'delivery') {
        navigate('/delivery/dashboard');
      }
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ maxWidth: '500px', width: '100%', margin: '0 auto' }}>
        <div className="text-center mb-20">
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔐</div>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#2c3e50', marginBottom: '8px' }}>
            Welcome Back
          </h2>
          <p style={{ color: '#6c757d' }}>Sign in to your account to continue</p>
        </div>
        
        {error && (
          <div className="text-danger text-center mb-20" style={{ 
            background: 'linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%)',
            padding: '16px',
            borderRadius: '12px',
            border: '1px solid #f5c6cb'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>👤 Account Type</label>
            <select
              name="userType"
              value={formData.userType}
              onChange={handleChange}
              required
              style={{ background: 'white' }}
            >
              <option value="users">👤 Customer</option>
              <option value="restaurants">🍽️ Restaurant Owner</option>
              <option value="delivery">🚚 Delivery Person</option>
            </select>
          </div>

          <div className="form-group">
            <label>📧 Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email address"
            />
          </div>

          <div className="form-group">
            <label>🔒 Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '16px', fontSize: '16px', fontWeight: '600' }}
            disabled={loading}
          >
            {loading ? '⏳ Signing in...' : '🚀 Sign In'}
          </button>
        </form>

        <div className="text-center mt-20">
          <p style={{ color: '#6c757d' }}>
            Don't have an account? 
            <Link to="/register" style={{ color: '#ff6b6b', fontWeight: '600', marginLeft: '8px' }}>
              Create one here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

