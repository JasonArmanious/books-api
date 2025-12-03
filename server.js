const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const booksRouter = require('./routes/books');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Root route - simple API description
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'CSC 436 Project 4 - Books API',
    endpoints: [
      'GET    /api/books',
      'GET    /api/books/:id',
      'POST   /api/books',
      'PUT    /api/books/:id',
      'DELETE /api/books/:id'
    ]
  });
});

// Books routes
app.use('/api/books', booksRouter);

// 404 handler for unknown routes
app.use((req, res, next) => {
  res.status(404).json({
    error: 'NotFound',
    message: 'The requested resource was not found.'
  });
});

// Generic error handler
app.use((err, req, res, next) => {
  console.error('Unexpected error:', err);
  res.status(500).json({
    error: 'ServerError',
    message: 'An unexpected error occurred on the server.'
  });
});

app.listen(PORT, () => {
  console.log(`Books API server listening at http://localhost:${PORT}`);
});
