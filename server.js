require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT;

// Connecting to MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.log('❌ MongoDB error:', err.message));

app.use(express.json());

// ===== ITEM MODEL =====
const itemSchema = new mongoose.Schema({
  name: {
      type: String,
      required: true,
      trim: true
  },
  description: {
      type: String,
      required: false
  },
  price: {
      type: Number,
      required: true,
      min: 0
    },
    quantity: {
        type: Number,
        required: true,
        min: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Item = mongoose.model('Item', itemSchema);

// ===== CRUD CONTROLLERS =====
const createItem = async (req, res) => {
    try {
        console.log('📝 Creating item:', req.body);
        const item = new Item(req.body);
        const savedItem = await item.save();
        res.status(201).json(savedItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getAllItems = async (req, res) => {
  try {
      const items = await Item.find();
      res.json(items);
  } catch (error) {
      res.status(500).json({ message: error.message });
  }
};

const getItemById = async (req, res) => {
  try {
      const item = await Item.findById(req.params.id);
      if (!item) return res.status(404).json({ message: 'Item not found' });
      res.json(item);
  } catch (error) {
      res.status(500).json({ message: error.message });
  }
};

const updateItem = async (req, res) => {
  try {
      const item = await Item.findByIdAndUpdate(
          req.params.id,
          req.body,
          { new: true, runValidators: true }
      );
      if (!item) return res.status(404).json({ message: 'Item not found' });
      res.json(item);
  } catch (error) {
      res.status(400).json({ message: error.message });
  }
};

const deleteItem = async (req, res) => {
  try {
      const item = await Item.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ message: 'Item not found' });
      res.json({ message: 'Item deleted successfully' });
  } catch (error) {
      res.status(500).json({ message: error.message });
  }
};
// ===== ROUTES =====
app.post('/api/items', createItem);
app.get('/api/items', getAllItems);
app.get('/api/items/:id', getItemById);
app.put('/api/items/:id', updateItem);
app.delete('/api/items/:id', deleteItem);

// Health check
app.get('/health', (req, res) => {
    res.json({ message: 'Server is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('📍 Endpoints:');
  console.log('   POST   /api/items     - Create item');
  console.log('   GET    /api/items     - Get all items');
  console.log('   GET    /api/items/:id - Get single item');
  console.log('   PUT    /api/items/:id - Update item');
  console.log('   DELETE /api/items/:id - Delete item');
  console.log('   GET    /health        - Health check');
});
module.exports = app;