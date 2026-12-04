# Products API

A simple REST API built with Node.js and Express.js for managing a list of products.
No database is used; data is stored in an in-memory array.

## Features

- Get all products
- Get a product by ID (Route Params)
- Filter products by category (Query Params)
- Custom middleware: request logger and product ID validation
- All responses in JSON format

## Project Structure

```
src/
├── app.js
├── data/
│   └── products.js
└── middlewares/
    ├── logger.js
    └── validateProductId.js
```

## Getting Started

```bash
npm install
npm start
```

The server runs on `http://localhost:5000`.

For development with auto-restart:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Return all products |
| GET | `/products/:id` | Return a product by ID |
| GET | `/products?category=electronics` | Filter products by category |

## Middleware

- **logger**: logs the HTTP method and URL of every request.
- **validateProductId**: returns `400` if the ID is not a positive integer.

## Testing with Postman

### 1. Get all products
`GET /products` → `200 OK`

![All products](screenshots/image1.png)

### 2. Get product by ID
`GET /products/1` → `200 OK`

![Product by ID](screenshots/image2.png)

### 3. Product not found
`GET /products/99` → `404 Not Found`

![Not found](screenshots/image5.png)

### 4. Invalid ID
`GET /products/abc` → `400 Bad Request`

![Invalid ID](screenshots/image3.png)

### 5. Filter by category
`GET /products?category=electronics` → `200 OK`

![Filter by category](screenshots/image6.png)

