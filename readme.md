# E-Commerce API

A RESTful API for managing products and sales analytics, built with **Node.js**, **Express.js**, and **MongoDB**.

---

## Table of Contents

- [Setup Instructions](#setup-instructions)
- [Tech Stack](#tech-stack)
- [API Type](#api-type)
- [Database](#database)
- [Endpoints Overview](#endpoints-overview)

---

## Setup Instructions

1. **Clone the repository:**
   ```sh
   git clone <your-repo-url>
   cd ecommerace-api
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

3. **Configure environment variables:**
   - Create a `.env` file in the root directory.
   - Add the following variables:
     ```
     MONGODB_URI=mongodb://localhost:27017/your-db-name
     SESSION_SECRET=your-secret-key
     PORT=3000
     ```

4. **Start the server:**
   ```sh
   npm run dev
   ```
   or
   ```sh
   node ./bin/www
   ```

---

## Tech Stack

- **Programming Language:** JavaScript (Node.js)
- **Framework:** Express.js
- **Database:** MongoDB (with Mongoose ODM)

---

## API Type

- **RESTful API**

---

## Database

- **MongoDB** is used for data storage.
- **Mongoose** is used for schema modeling and database interaction.

---

## Endpoints Overview

### Product Endpoints

| Method | Endpoint                       | Description                        |
|--------|------------------------------- |------------------------------------|
| GET    | `/product/inventory`           | Get paginated product inventory. Query params: `page`, `limit` |
| POST   | `/product/products`            | Add a new product. Body: `name`, `category`, `price`, `stock` |
| PUT    | `/product/inventory/:id`       | Update product stock by ID. Body: `stock` |

### Sales Endpoints

| Method | Endpoint                       | Description                        |
|--------|------------------------------- |------------------------------------|
| GET    | `/sales/get-sales`             | Get sales data. Query params: `startDate`, `endDate`, `product`, `category` |
| GET    | `/sales/analytics/revenue`     | Get sales analytics and revenue. Query param: `period` (`daily`, `weekly`, `monthly`, `yearly`) |

---

## Notes

- All endpoints return JSON responses.
- Error handling is implemented via middleware.
- Session management and CORS are enabled.

---

## License

MIT