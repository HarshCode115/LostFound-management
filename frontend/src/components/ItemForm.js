import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ItemForm = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    itemName: '',
    description: '',
    type: 'Lost',
    location: '',
    date: new Date().toISOString().split('T')[0],
    contactInfo: '',
    category: '',
    status: 'Open'
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (item) {
      setFormData({
        itemName: item.itemName || '',
        description: item.description || '',
        type: item.type || 'Lost',
        location: item.location || '',
        date: item.date ? new Date(item.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        contactInfo: item.contactInfo || '',
        category: item.category || '',
        status: item.status || 'Open'
      });
    }
  }, [item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.itemName.trim()) {
      newErrors.itemName = 'Item name is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }
    
    if (!formData.contactInfo.trim()) {
      newErrors.contactInfo = 'Contact information is required';
    }
    
    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      let response;
      if (item) {
        // Update existing item
        response = await axios.put(`/api/items/${item._id}`, formData);
      } else {
        // Create new item
        response = await axios.post('/api/items', formData);
      }
      
      onSave(response.data.item);
    } catch (error) {
      console.error('Error saving item:', error);
      const errorMessage = error.response?.data?.message || 'Error saving item';
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    'Electronics',
    'Books',
    'Clothing',
    'Accessories',
    'Documents',
    'Keys',
    'Wallet/Purse',
    'Mobile Phone',
    'Laptop',
    'Jewelry',
    'Bag/Backpack',
    'Others'
  ];

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="itemName" className="form-label">Item Name *</label>
          <input
            type="text"
            className={`form-control ${errors.itemName ? 'is-invalid' : ''}`}
            id="itemName"
            name="itemName"
            value={formData.itemName}
            onChange={handleChange}
            placeholder="e.g., Black Wallet, iPhone 13"
            required
          />
          {errors.itemName && (
            <div className="invalid-feedback">{errors.itemName}</div>
          )}
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="category" className="form-label">Category *</label>
          <select
            className={`form-select ${errors.category ? 'is-invalid' : ''}`}
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && (
            <div className="invalid-feedback">{errors.category}</div>
          )}
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="type" className="form-label">Type *</label>
          <select
            className="form-select"
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="Lost">Lost Item</option>
            <option value="Found">Found Item</option>
          </select>
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="date" className="form-label">Date *</label>
          <input
            type="date"
            className="form-control"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            max={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <div className="col-12 mb-3">
          <label htmlFor="description" className="form-label">Description *</label>
          <textarea
            className={`form-control ${errors.description ? 'is-invalid' : ''}`}
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Provide detailed description of the item (color, size, distinguishing features, etc.)"
            required
          ></textarea>
          {errors.description && (
            <div className="invalid-feedback">{errors.description}</div>
          )}
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="location" className="form-label">Location *</label>
          <input
            type="text"
            className={`form-control ${errors.location ? 'is-invalid' : ''}`}
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Library, Cafeteria, Room 201"
            required
          />
          {errors.location && (
            <div className="invalid-feedback">{errors.location}</div>
          )}
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="contactInfo" className="form-label">Contact Information *</label>
          <input
            type="text"
            className={`form-control ${errors.contactInfo ? 'is-invalid' : ''}`}
            id="contactInfo"
            name="contactInfo"
            value={formData.contactInfo}
            onChange={handleChange}
            placeholder="Phone number or email"
            required
          />
          {errors.contactInfo && (
            <div className="invalid-feedback">{errors.contactInfo}</div>
          )}
        </div>

        {item && (
          <div className="col-md-6 mb-3">
            <label htmlFor="status" className="form-label">Status</label>
            <select
              className="form-select"
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Open">Open</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        )}
      </div>

      <div className="d-flex justify-content-end gap-2">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              {item ? 'Updating...' : 'Saving...'}
            </>
          ) : (
            item ? 'Update Item' : 'Save Item'
          )}
        </button>
      </div>
    </form>
  );
};

export default ItemForm;
