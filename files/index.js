require('dotenv').config();
const express        = require('express');
const cors           = require('cors');
const swaggerUi      = require('swagger-ui-express');
const connectDB      = require('./config/db');
const swaggerSpec    = require('./config/swagger');

const app  = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Swagger docs
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: 'Todo API Docs',
}));

// Routes
app.use('/api/auth',  require('./routes/auth'));
app.use('/api/todos', require('./routes/todos'));

// Health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '💰 Todo API is running!',
    docs:    `http://localhost:${PORT}/api/docs`,
    version: '1.0.0',
    author:  'Shivam Bande (zoro1225)',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📖 Swagger docs at http://localhost:${PORT}/api/docs\n`);
});
