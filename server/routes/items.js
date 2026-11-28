import express from 'express';
import mongoose from 'mongoose';
import Item from '../models/Item.js';

const router = express.Router();

const ALLOWED_FIELDS = [
  'title',
  'description',
  'type',
  'category',
  'location',
  'contactInfo',
  'status',
  'image',
];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function pickItemFields(body) {
  const payload = {};
  for (const field of ALLOWED_FIELDS) {
    if (body[field] !== undefined) {
      if ((field === 'category' || field === 'status') && body[field] === '') {
        continue;
      }
      if (field === 'image') {
        payload.image = typeof body.image === 'string' ? body.image : '';
        continue;
      }
      payload[field] = body[field];
    }
  }
  return payload;
}

// GET /api/items/stats - Summary counts across all items
router.get('/stats', async (req, res, next) => {
  try {
    const [total, lost, found, claimed] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ type: 'Lost' }),
      Item.countDocuments({ type: 'Found' }),
      Item.countDocuments({ status: 'Claimed' }),
    ]);

    res.json({ total, lost, found, claimed });
  } catch (error) {
    next(error);
  }
});

// GET /api/items - List items with optional search, type, category, and status filters
router.get('/', async (req, res, next) => {
  try {
    const { search, type, category, status } = req.query;
    const filter = {};

    if (type && type !== 'All') {
      filter.type = type;
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (status && status !== 'All') {
      filter.status = status;
    }

    if (search && search.trim()) {
      const pattern = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [
        { title: pattern },
        { description: pattern },
        { location: pattern },
        { category: pattern },
      ];
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
});

// GET /api/items/:id - Fetch a single item by ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json(item);
  } catch (error) {
    next(error);
  }
});

// POST /api/items - Create a new lost or found item
router.post('/', async (req, res, next) => {
  try {
    const payload = pickItemFields(req.body);
    const createdItem = await Item.create(payload);
    res.status(201).json(createdItem);
  } catch (error) {
    next(error);
  }
});

// PUT /api/items/:id - Update item details or status
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const updates = pickItemFields(req.body);
    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json(updatedItem);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/items/:id - Delete an item
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.status(200).json({ message: 'Item deleted successfully', id: deletedItem._id });
  } catch (error) {
    next(error);
  }
});

export default router;
