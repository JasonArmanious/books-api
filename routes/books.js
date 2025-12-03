const express = require('express');
const router = express.Router();

const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} = require('../data/booksData');

// Helper: parse book id safely
function parseId(param) {
  const id = parseInt(param, 10);
  return Number.isNaN(id) ? null : id;
}

// GET /api/books - list all books
router.get('/', (req, res) => {
  const books = getAllBooks();
  res.status(200).json({
    data: books,
    count: books.length
  });
});

// GET /api/books/:id - get one book by id
router.get('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({
      error: 'BadRequest',
      message: 'Book id must be a valid number.'
    });
  }

  const book = getBookById(id);
  if (!book) {
    return res.status(404).json({
      error: 'NotFound',
      message: `Book with id ${id} was not found.`
    });
  }

  res.status(200).json({ data: book });
});

// POST /api/books - create a new book
router.post('/', (req, res) => {
  const { title, author, year, finished } = req.body;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({
      error: 'BadRequest',
      message: 'A non-empty string "title" field is required.'
    });
  }

  if (!author || typeof author !== 'string' || !author.trim()) {
    return res.status(400).json({
      error: 'BadRequest',
      message: 'A non-empty string "author" field is required.'
    });
  }

  if (typeof year !== 'number' || !Number.isInteger(year)) {
    return res.status(400).json({
      error: 'BadRequest',
      message: '"year" must be an integer.'
    });
  }

  const newBook = createBook({
    title: title.trim(),
    author: author.trim(),
    year,
    finished
  });

  res.status(201).json({
    message: 'Book created successfully.',
    data: newBook
  });
});

// PUT /api/books/:id - update an existing book
router.put('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({
      error: 'BadRequest',
      message: 'Book id must be a valid number.'
    });
  }

  const existing = getBookById(id);
  if (!existing) {
    return res.status(404).json({
      error: 'NotFound',
      message: `Book with id ${id} was not found.`
    });
  }

  const { title, author, year, finished } = req.body;

  const updates = {};

  if (title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'If provided, "title" must be a non-empty string.'
      });
    }
    updates.title = title.trim();
  }

  if (author !== undefined) {
    if (typeof author !== 'string' || !author.trim()) {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'If provided, "author" must be a non-empty string.'
      });
    }
    updates.author = author.trim();
  }

  if (year !== undefined) {
    if (typeof year !== 'number' || !Number.isInteger(year)) {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'If provided, "year" must be an integer.'
      });
    }
    updates.year = year;
  }

  if (finished !== undefined) {
    if (typeof finished !== 'boolean') {
      return res.status(400).json({
        error: 'BadRequest',
        message: 'If provided, "finished" must be a boolean.'
      });
    }
    updates.finished = finished;
  }

  const updated = updateBook(id, updates);

  res.status(200).json({
    message: 'Book updated successfully.',
    data: updated
  });
});

// DELETE /api/books/:id - remove a book
router.delete('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({
      error: 'BadRequest',
      message: 'Book id must be a valid number.'
    });
  }

  const removed = deleteBook(id);
  if (!removed) {
    return res.status(404).json({
      error: 'NotFound',
      message: `Book with id ${id} was not found.`
    });
  }

  res.status(200).json({
    message: 'Book deleted successfully.',
    data: removed
  });
});

module.exports = router;
