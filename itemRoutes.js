const express = require('express');
const Item = require('../models/Item');

const router = express.Router();

// GET /api/items - Get all items (supports optional ?search= and ?category=)
router.get('/', async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (search && String(search).trim() !== '') {
      filter.name = { $regex: String(search).trim(), $options: 'i' };
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch items', error: error.message });
  }
});

// GET /api/items/low-stock - Get items with stock < threshold (default 20)
router.get('/low-stock', async (req, res) => {
  try {
    const threshold = Number(req.query.threshold) || 20;
    const items = await Item.find({ stock: { $lt: threshold } }).sort({ stock: 1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch low stock items', error: error.message });
  }
});

// POST /api/items - Create a new item
router.post('/', async (req, res) => {
  try {
    const { name, category, price, stock, unit, image, description } = req.body;
    if (!name || stock === undefined || stock === null || stock === '') {
      return res.status(400).json({ message: 'Name and stock are required' });
    }

    const newItem = await Item.create({
      name: String(name).trim(),
      category: category ? String(category).trim() : 'Grains',
      price: price !== undefined && price !== '' ? Number(price) : 0,
      stock: Number(stock),
      unit: unit ? String(unit).trim() : 'kg',
      image: image ? String(image).trim() : '',
      description: description ? String(description).trim() : '',
    });

    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create item', error: error.message });
  }
});

// PUT /api/items/:id - Update an item
router.put('/:id', async (req, res) => {
  try {
    const { name, category, price, stock, unit, image, description } = req.body;
    const updates = {};

    if (name !== undefined) updates.name = String(name).trim();
    if (category !== undefined) updates.category = String(category).trim();
    if (price !== undefined && price !== '') updates.price = Number(price);
    if (stock !== undefined) updates.stock = Number(stock);
    if (unit !== undefined) updates.unit = String(unit).trim();
    if (image !== undefined) updates.image = String(image).trim();
    if (description !== undefined) updates.description = String(description).trim();

    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update item', error: error.message });
  }
});

// DELETE /api/items/:id - Delete an item
router.delete('/:id', async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ message: 'Item deleted', id: deletedItem._id });
  } catch (error) {
    res.status(400).json({ message: 'Failed to delete item', error: error.message });
  }
});

module.exports = router;
