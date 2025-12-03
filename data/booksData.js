// data/booksData.js
//
// Simple in-memory data store for books.
// Each book has: id (number), title (string), author (string),
// year (number), and finished (boolean).

let books = [
  { id: 1, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', year: 1999, finished: true },
  { id: 2, title: 'Clean Code', author: 'Robert C. Martin', year: 2008, finished: false },
  { id: 3, title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', year: 2008, finished: true }
];

let nextId = 4;

function getAllBooks() {
  return books;
}

function getBookById(id) {
  return books.find(b => b.id === id) || null;
}

function createBook(payload) {
  const newBook = {
    id: nextId++,
    title: payload.title,
    author: payload.author,
    year: payload.year,
    finished: Boolean(payload.finished)
  };
  books.push(newBook);
  return newBook;
}

function updateBook(id, payload) {
  const book = getBookById(id);
  if (!book) return null;

  if (payload.title !== undefined) {
    book.title = payload.title;
  }
  if (payload.author !== undefined) {
    book.author = payload.author;
  }
  if (payload.year !== undefined) {
    book.year = payload.year;
  }
  if (payload.finished !== undefined) {
    book.finished = Boolean(payload.finished);
  }

  return book;
}

function deleteBook(id) {
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return null;
  const [removed] = books.splice(index, 1);
  return removed;
}

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};
