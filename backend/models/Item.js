const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: [true, 'Please enter the item name'],
    trim: true,
    maxlength: [100, 'Item name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please enter the item description'],
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  type: {
    type: String,
    required: [true, 'Please specify the type'],
    enum: {
      values: ['Lost', 'Found'],
      message: 'Type must be either Lost or Found'
    }
  },
  location: {
    type: String,
    required: [true, 'Please enter the location'],
    trim: true,
    maxlength: [200, 'Location cannot exceed 200 characters']
  },
  date: {
    type: Date,
    required: [true, 'Please enter the date'],
    default: Date.now
  },
  contactInfo: {
    type: String,
    required: [true, 'Please enter contact information'],
    trim: true,
    maxlength: [100, 'Contact info cannot exceed 100 characters']
  },
  category: {
    type: String,
    required: [true, 'Please enter the category'],
    trim: true,
    maxlength: [50, 'Category cannot exceed 50 characters']
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['Open', 'Resolved'],
    default: 'Open'
  }
});

module.exports = mongoose.model('Item', itemSchema);
