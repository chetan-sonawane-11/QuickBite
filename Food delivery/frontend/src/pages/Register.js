import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    userType: 'users',
    name: '',
    email: '',
    password: '',
    address: '',
    phone: '',
    description: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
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

    // Prepare data based on user type
    let registrationData = {
      name: formData.name,
      email: formData.email,
      password: formData.password
    };

    if (formData.userType === 'users') {
      registrationData.address = formData.address;
    } else if (formData.userType === 'restaurants') {
      registrationData.address = formData.address;
      registrationData.phone = formData.phone;
      registrationData.description = formData.description;
    } else if (formData.userType === 'delivery') {
      registrationData.phone = formData.phone;
    }

    const result = await register(registrationData, formData.userType);
    
    if (result.success) {
      navigate('/login');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 0' }}>
      <div className="card" style={{ maxWidth: '600px', width: '100%', margin: '0 auto' }}>
        <div className="text-center mb-20">
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🚀</div>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#2c3e50', marginBottom: '8px' }}>
            Join Our Community
          </h2>
          <p style={{ color: '#6c757d' }}>Create your account and start your food journey</p>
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
              <option value="users">👤 Customer - Order delicious food</option>
              <option value="restaurants">🍽️ Restaurant Owner - List your restaurant</option>
              <option value="delivery">🚚 Delivery Person - Earn by delivering</option>
            </select>
          </div>

          <div className="form-group">
            <label>👋 Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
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
              placeholder="Create a strong password"
            />
          </div>

          {(formData.userType === 'users' || formData.userType === 'restaurants') && (
            <div className="form-group">
              <label>📍 Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required={formData.userType === 'users' || formData.userType === 'restaurants'}
                placeholder={formData.userType === 'users' ? 'Your delivery address' : 'Restaurant address'}
              />
            </div>
          )}

          {(formData.userType === 'restaurants' || formData.userType === 'delivery') && (
            <div className="form-group">
              <label>📞 Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required={formData.userType === 'restaurants' || formData.userType === 'delivery'}
                placeholder="Enter your phone number"
              />
            </div>
          )}

          {formData.userType === 'restaurants' && (
            <div className="form-group">
              <label>📝 Restaurant Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                placeholder="Tell us about your restaurant..."
              />
            </div>
          )}

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '16px', fontSize: '16px', fontWeight: '600' }}
            disabled={loading}
          >
            {loading ? '⏳ Creating Account...' : '🎉 Create Account'}
          </button>
        </form>

        <div className="text-center mt-20">
          <p style={{ color: '#6c757d' }}>
            Already have an account? 
            <Link to="/login" style={{ color: '#ff6b6b', fontWeight: '600', marginLeft: '8px' }}>
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

