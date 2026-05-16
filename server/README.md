# Eco Shopy Express Server

This folder contains a basic Node.js Express server with CORS, dotenv, and MongoDB connection using Mongoose.

## Setup

1. Install dependencies:
   ```bash
   cd server
   npm install
   ```

2. Copy `.env.example` to `.env` and update values.

3. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

- `POST /api/auth/signup` - register a new user
- `POST /api/auth/login` - login and receive a JWT token
- `GET /api/products` - get all products
- `GET /api/products/:id` - get product by ID
- `GET /api/cart` - get current authenticated user's cart
- `POST /api/cart` - add an item to cart (`productId`, `quantity`)
- `PUT /api/cart/:itemId` - update cart item quantity
- `DELETE /api/cart/:itemId` - remove an item from cart
- `POST /api/orders` - place an order from the authenticated user's cart
- `GET /api/orders` - fetch authenticated user's order history
- `GET /api/orders/:id` - fetch a specific order by ID
- `GET /api/example` - fetch sample records
- `POST /api/example` - create a sample record
