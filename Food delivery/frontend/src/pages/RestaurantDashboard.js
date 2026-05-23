import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

const RestaurantDashboard = () => {
  const { user } = useAuth();
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddItem, setShowAddItem] = useState(false);
  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    imageUrl: ''
  });

  useEffect(() => {
    if (!user || user.userType !== 'restaurants') {
      return;
    }
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const [menuResponse, ordersResponse] = await Promise.all([
        api.get(`/restaurants/${user.id}/menu`),
        api.get(`/restaurants/${user.id}/orders`)
      ]);
      
      setMenuItems(menuResponse.data);
      setOrders(ordersResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const addMenuItem = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/restaurants/${user.id}/menu`, null, {
        params: {
          name: newItem.name,
          description: newItem.description,
          price: newItem.price,
          category: newItem.category,
          imageUrl: newItem.imageUrl
        }
      });
      
      setNewItem({ name: '', description: '', price: '', category: '', imageUrl: '' });
      setShowAddItem(false);
      fetchData();
    } catch (error) {
      alert('Error adding menu item: ' + (error.response?.data || error.message));
    }
  };

  const deleteMenuItem = async (itemId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await api.delete(`/menu/${itemId}`);
        fetchData();
      } catch (error) {
        alert('Error deleting menu item: ' + (error.response?.data || error.message));
      }
    }
  };

  const assignDeliveryPerson = async (orderId) => {
    const deliveryPersonId = prompt('Enter delivery person ID:');
    if (deliveryPersonId) {
      try {
        await api.put(`/orders/${orderId}/assign/${deliveryPersonId}`);
        fetchData();
      } catch (error) {
        alert('Error assigning delivery person: ' + (error.response?.data || error.message));
      }
    }
  };

  if (!user || user.userType !== 'restaurants') {
    return (
      <div className="text-center">
        <h2>Access Denied</h2>
        <p>Please login as a restaurant to access the dashboard.</p>
      </div>
    );
  }

  if (loading) {
    return <div className="text-center">Loading dashboard...</div>;
  }

  return (
    <div>
      <h2>Restaurant Dashboard</h2>
      
      <div className="grid grid-2">
        <div className="card">
          <h3>Menu Management</h3>
          <button 
            onClick={() => setShowAddItem(!showAddItem)}
            className="btn btn-primary"
          >
            {showAddItem ? 'Cancel' : 'Add Menu Item'}
          </button>
          
          {showAddItem && (
            <form onSubmit={addMenuItem} style={{ marginTop: '20px' }}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={newItem.name}
                  onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <input
                  type="text"
                  value={newItem.description}
                  onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  step="0.01"
                  value={newItem.price}
                  onChange={(e) => setNewItem({...newItem, price: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  value={newItem.category}
                  onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Image URL</label>
                <input
                  type="url"
                  value={newItem.imageUrl}
                  onChange={(e) => setNewItem({...newItem, imageUrl: e.target.value})}
                />
              </div>
              <button type="submit" className="btn btn-success">
                Add Item
              </button>
            </form>
          )}
          
          <div style={{ marginTop: '20px' }}>
            {menuItems.map(item => (
              <div key={item.id} className="food-item">
                <div className="food-item-info">
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                  <p><strong>Category:</strong> {item.category}</p>
                </div>
                <div className="food-item-price">
                  <div>${item.price}</div>
                  <button 
                    onClick={() => deleteMenuItem(item.id)}
                    className="btn btn-danger"
                    style={{ marginTop: '10px' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Orders</h3>
          {orders.length === 0 ? (
            <p>No orders yet</p>
          ) : (
            <div>
              {orders.map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <span className="order-number">Order #{order.orderNumber}</span>
                    <div className={`order-status status-${order.status.toLowerCase()}`}>
                      {order.status}
                    </div>
                  </div>
                  <p><strong>Customer:</strong> {order.user?.name}</p>
                  <p><strong>Total:</strong> ${order.totalAmount}</p>
                  <p><strong>Address:</strong> {order.deliveryAddress}</p>
                  
                  {order.status === 'PENDING' && (
                    <button 
                      onClick={() => assignDeliveryPerson(order.id)}
                      className="btn btn-primary"
                    >
                      Assign Delivery Person
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RestaurantDashboard;


