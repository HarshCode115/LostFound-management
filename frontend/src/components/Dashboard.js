import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ItemForm from './ItemForm';
import ItemList from './ItemList';
import SearchBar from './SearchBar';

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    filterItems();
  }, [items, searchQuery, filterType]);

  const fetchItems = async () => {
    try {
      const response = await axios.get('/api/items');
      setItems(response.data.items);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching items:', error);
      setLoading(false);
    }
  };

  const filterItems = () => {
    let filtered = items;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(item => item.type === filterType);
    }

    setFilteredItems(filtered);
  };

  const handleAddItem = () => {
    setEditingItem(null);
    setShowAddForm(true);
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setShowAddForm(true);
  };

  const handleFormClose = () => {
    setShowAddForm(false);
    setEditingItem(null);
  };

  const handleItemSaved = (savedItem) => {
    if (editingItem) {
      // Update existing item
      setItems(items.map(item => 
        item._id === savedItem._id ? savedItem : item
      ));
    } else {
      // Add new item
      setItems([savedItem, ...items]);
    }
    handleFormClose();
  };

  const handleDeleteItem = async (itemId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`/api/items/${itemId}`);
        setItems(items.filter(item => item._id !== itemId));
      } catch (error) {
        console.error('Error deleting item:', error);
        alert('Error deleting item. Please try again.');
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      {/* Header */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm mb-4">
        <div className="container-fluid">
          <span className="navbar-brand">
            <strong>Lost & Found</strong> - {user.name}
          </span>
          <div className="d-flex align-items-center">
            <span className="text-muted me-3">
              {items.length} items reported
            </span>
            <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="row">
        <div className="col-12">
          {/* Search and Filter Bar */}
          <div className="search-container">
            <div className="row align-items-end">
              <div className="col-md-6 mb-3 mb-md-0">
                <SearchBar
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  placeholder="Search by item name, category, or description..."
                />
              </div>
              <div className="col-md-3 mb-3 mb-md-0">
                <select
                  className="form-select"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option value="all">All Items</option>
                  <option value="Lost">Lost Items</option>
                  <option value="Found">Found Items</option>
                </select>
              </div>
              <div className="col-md-3">
                <button
                  className="btn btn-primary w-100"
                  onClick={handleAddItem}
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Report New Item
                </button>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="row mb-4">
            <div className="col-md-4 mb-3">
              <div className="card text-center">
                <div className="card-body">
                  <h5 className="card-title text-primary">{items.filter(item => item.type === 'Lost').length}</h5>
                  <p className="card-text">Lost Items</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card text-center">
                <div className="card-body">
                  <h5 className="card-title text-success">{items.filter(item => item.type === 'Found').length}</h5>
                  <p className="card-text">Found Items</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card text-center">
                <div className="card-body">
                  <h5 className="card-title text-info">{items.filter(item => item.status === 'Open').length}</h5>
                  <p className="card-text">Open Cases</p>
                </div>
              </div>
            </div>
          </div>

          {/* Items List */}
          <ItemList
            items={filteredItems}
            onEdit={handleEditItem}
            onDelete={handleDeleteItem}
            currentUserId={user.id}
          />

          {/* Add/Edit Item Form Modal */}
          {showAddForm && (
            <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
              <div className="modal-dialog modal-lg">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">
                      {editingItem ? 'Edit Item' : 'Report New Item'}
                    </h5>
                    <button type="button" className="btn-close" onClick={handleFormClose}></button>
                  </div>
                  <div className="modal-body">
                    <ItemForm
                      item={editingItem}
                      onSave={handleItemSaved}
                      onCancel={handleFormClose}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
