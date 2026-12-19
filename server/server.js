import express from 'express';
import cors from 'cors';
import { AggregatorService } from './services/aggregatorService.js';
import { BasketService } from './services/basketService.js';

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const aggregatorService = new AggregatorService();
const basketService = new BasketService();

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'QuickScan Comparison API', timestamp: new Date() });
});

// Get supported locations
app.get('/api/locations', (req, res) => {
  try {
    const locations = aggregatorService.getLocations();
    res.json({ success: true, data: locations });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Resolve standard or custom pincode
app.post('/api/locations/resolve', (req, res) => {
  try {
    const { pincodeOrId } = req.body;
    const resolved = aggregatorService.resolveLocation(pincodeOrId);
    res.json({ success: true, data: resolved });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Detect live GPS location
app.post('/api/locations/detect-gps', async (req, res) => {
  try {
    const { latitude, longitude } = req.body;
    const location = await aggregatorService.detectGpsLocation({ latitude, longitude });
    res.json({ success: true, data: location });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get categories
app.get('/api/categories', (req, res) => {
  try {
    const categories = aggregatorService.getCategories();
    res.json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Search & compare products across all 4 platforms
app.get('/api/search', (req, res) => {
  try {
    const { q = '', category = 'all', location = 'blr-koramangala', sortBy = 'cheapest' } = req.query;
    const results = aggregatorService.searchProducts({
      query: q,
      category,
      locationId: location,
      sortBy
    });
    res.json({
      success: true,
      count: results.length,
      location,
      query: q,
      category,
      data: results
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get single product details & comparison
app.get('/api/product/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { location = 'blr-koramangala' } = req.query;
    const product = aggregatorService.getProductById(id, location);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Trending deals with top price differences
app.get('/api/trending', (req, res) => {
  try {
    const { location = 'blr-koramangala' } = req.query;
    const deals = aggregatorService.getTrendingDeals(location);
    res.json({ success: true, data: deals });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Compare entire multi-item grocery basket
app.post('/api/compare-basket', (req, res) => {
  try {
    const { items = [], locationId = 'blr-koramangala' } = req.body;
    const result = basketService.compareBasket(items, locationId);
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.join(__dirname, '../client/dist');

// Serve production frontend assets instantly
app.use(express.static(distPath));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 QuickScan API & App running on http://localhost:${PORT}`);
});
