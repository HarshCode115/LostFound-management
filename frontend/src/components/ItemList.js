import React from 'react';

const ItemList = ({ items, onEdit, onDelete, currentUserId }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-5">
        <div className="mb-3">
          <i className="bi bi-search" style={{ fontSize: '3rem', color: '#6c757d' }}></i>
        </div>
        <h4 className="text-muted">No items found</h4>
        <p className="text-muted">
          {items.length === 0 ? 'Start by reporting your first lost or found item.' : 'Try adjusting your search criteria.'}
        </p>
      </div>
    );
  }

  return (
    <div className="row">
      {items.map((item) => (
        <div key={item._id} className="col-lg-6 col-xl-4 mb-4">
          <div className={`card h-100 item-card ${item.type === 'Lost' ? 'item-type-lost' : 'item-type-found'}`}>
            <div className="card-body position-relative">
              {/* Status Badge */}
              <span className={`status-badge badge ${item.status === 'Open' ? 'bg-warning' : 'bg-success'}`}>
                {item.status}
              </span>

              {/* Type Badge */}
              <div className="mb-2">
                <span className={`badge ${item.type === 'Lost' ? 'bg-danger' : 'bg-success'}`}>
                  {item.type}
                </span>
                <span className="badge bg-info ms-2">{item.category}</span>
              </div>

              {/* Item Name */}
              <h5 className="card-title">{item.itemName}</h5>

              {/* Description */}
              <p className="card-text text-muted small">
                {item.description.length > 100 
                  ? `${item.description.substring(0, 100)}...` 
                  : item.description}
              </p>

              {/* Details */}
              <div className="mb-3">
                <div className="small text-muted mb-1">
                  <i className="bi bi-geo-alt me-1"></i>
                  <strong>Location:</strong> {item.location}
                </div>
                <div className="small text-muted mb-1">
                  <i className="bi bi-calendar me-1"></i>
                  <strong>Date:</strong> {formatDate(item.date)}
                </div>
                <div className="small text-muted mb-1">
                  <i className="bi bi-person me-1"></i>
                  <strong>Reported by:</strong> {item.reportedBy?.name || 'Unknown'}
                </div>
                <div className="small text-muted">
                  <i className="bi bi-telephone me-1"></i>
                  <strong>Contact:</strong> {item.contactInfo}
                </div>
              </div>

              {/* Actions */}
              {item.reportedBy?._id === currentUserId && (
                <div className="item-actions">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => onEdit(item)}
                  >
                    <i className="bi bi-pencil me-1"></i>
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => onDelete(item._id)}
                  >
                    <i className="bi bi-trash me-1"></i>
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
