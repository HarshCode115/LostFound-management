const express = require('express');
const Item = require('../models/Item');
const protect = require('../middleware/auth');
const router = express.Router();

// All item routes are protected
router.use(protect);

// Add a new item
router.post('/', async (req, res) => {
  try {
    const { itemName, description, type, location, date, contactInfo, category } = req.body;

    // Validate required fields
    if (!itemName || !description || !type || !location || !contactInfo || !category) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Create new item
    const item = new Item({
      itemName,
      description,
      type,
      location,
      date: date || new Date(),
      contactInfo,
      category,
      reportedBy: req.user._id
    });

    await item.save();

    // Populate user information
    await item.populate('reportedBy', 'name email');

    res.status(201).json({
      success: true,
      message: 'Item added successfully',
      item
    });
  } catch (error) {
    console.error('Add item error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while adding item'
    });
  }
});

// Get all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find()
      .populate('reportedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: items.length,
      items
    });
  } catch (error) {
    console.error('Get items error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching items'
    });
  }
});

// Get item by ID
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id)
      .populate('reportedBy', 'name email');

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    res.json({
      success: true,
      item
    });
  } catch (error) {
    console.error('Get item error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching item'
    });
  }
});

// Update item
router.put('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // Check if user is the one who reported the item
    if (item.reportedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You can only update your own items'
      });
    }

    const { itemName, description, type, location, date, contactInfo, category, status } = req.body;

    // Update fields
    if (itemName) item.itemName = itemName;
    if (description) item.description = description;
    if (type) item.type = type;
    if (location) item.location = location;
    if (date) item.date = date;
    if (contactInfo) item.contactInfo = contactInfo;
    if (category) item.category = category;
    if (status) item.status = status;

    await item.save();
    await item.populate('reportedBy', 'name email');

    res.json({
      success: true,
      message: 'Item updated successfully',
      item
    });
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating item'
    });
  }
});

// Delete item
router.delete('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // Check if user is the one who reported the item
    if (item.reportedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You can only delete your own items'
      });
    }

    await Item.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Item deleted successfully'
    });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting item'
    });
  }
});

// Search items by name or category
router.get('/search', async (req, res) => {
  try {
    const { name, category, type } = req.query;

    // Build search query
    let searchQuery = {};

    if (name) {
      searchQuery.itemName = { $regex: name, $options: 'i' };
    }

    if (category) {
      searchQuery.category = { $regex: category, $options: 'i' };
    }

    if (type) {
      searchQuery.type = type;
    }

    const items = await Item.find(searchQuery)
      .populate('reportedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: items.length,
      items
    });
  } catch (error) {
    console.error('Search items error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while searching items'
    });
  }
});

module.exports = router;
