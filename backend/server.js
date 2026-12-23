import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import chatRoutes from './routes/chatRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

let databaseStatus = 'disconnected';

const allowedOrigins = (
  process.env.CLIENT_URLS ||
  'http://localhost:5173,http://localhost:5174,http://localhost:5175'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(
      new Error('This origin is not allowed by AppleVerse CORS policy.')
    );
  },
  credentials: true
}));

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/chat', chatRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    database: databaseStatus,
    name: 'AppleVerse API Server',
    version: '2.0.0',
    timestamp: new Date().toISOString()
  });
});

// Home route
app.get('/', (req, res) => {
  res.json({ message: 'AppleVerse API is running' });
});

// Not found
app.use((req, res) => {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error('[AppleVerse API]', error);

  res.status(error.status || 500).json({
    message: error.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development'
      ? { stack: error.stack }
      : {})
  });
});

// Start server
const startServer = async () => {
  try {
    if (process.env.SKIP_DB === 'true') {
      console.log('[AppleVerse] SKIP_DB=true — skipping MongoDB connection.');
    } else {
      await connectDB();
      databaseStatus = 'connected';
    }

    app.listen(PORT, () => {
      console.log(`AppleVerse backend running on http://localhost:${PORT}`);
      console.log(`Database status: ${databaseStatus}`);
    });
  } catch (error) {
    console.error('[AppleVerse] Server startup aborted:', error.message);
    process.exit(1);
  }
};

startServer();