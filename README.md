# CSC 436 - Project 4 Example: Books API

This is an example implementation of CSC 436 Project 4 using a **books** resource
instead of tasks. It demonstrates a simple RESTful API built with Node.js and Express.

## Features

- Single resource: `books`
- In-memory data store (no database)
- Full CRUD:
  - `GET /api/books`
  - `GET /api/books/:id`
  - `POST /api/books`
  - `PUT /api/books/:id`
  - `DELETE /api/books/:id`
- Basic error handling for invalid IDs, missing fields, and not found resources
- Example Postman collection for testing

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```bash
npm install
```

### Running the server

```bash
npm start
```

By default, the API listens on `http://localhost:3000`.

## API Overview

### GET /api/books

Returns all books.

**Response example:**

```json
{
  "data": [
    {
      "id": 1,
      "title": "The Pragmatic Programmer",
      "author": "Andrew Hunt",
      "year": 1999,
      "finished": true
    }
  ],
  "count": 1
}
```

### POST /api/books

Creates a new book.

**Request body:**

```json
{
  "title": "Clean Architecture",
  "author": "Robert C. Martin",
  "year": 2017,
  "finished": false
}
```

### Error Handling

- `400 BadRequest` for invalid IDs or invalid/missing fields
- `404 NotFound` when a book with the given id does not exist
- `500 ServerError` for unexpected server errors

## Postman Collection

Use `postman_collection.json` in this folder to quickly test all endpoints.

Import it into Postman, make sure the server is running, and execute each request.
