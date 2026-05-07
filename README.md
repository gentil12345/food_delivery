# 🍔 FoodRush - Food Delivery System

A full-stack **MERN** food delivery application with admin dashboard, built with **SweetAlert2** and **React Icons**.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Alerts | SweetAlert2 |
| Icons | React Icons |
| File Upload | Multer |

---

## ✨ Features

### 👤 User Features
- Register / Login with JWT auth
- Browse menu with search, filter by category, sort by price/rating
- View food details with quantity selector
- Add to cart, update quantities, remove items
- Checkout with delivery address & payment method
- Track order status with visual progress tracker
- Cancel pending orders
- Edit profile

### 🔧 Admin Features
- Dashboard with stats (foods, orders, users, revenue)
- Add / Edit / Delete food items with image upload
- Manage all orders & update status
- Manage users (delete, toggle admin role)

---

## 📁 Project Structure

```
├── backend/
│   ├── controllers/       # Business logic
│   ├── middleware/        # Auth & upload middleware
│   ├── models/            # Mongoose schemas
│   ├── routes/            # Express routes
│   ├── uploads/           # Uploaded images
│   ├── seeder.js          # Seed demo data
│   ├── server.js          # Entry point
│   └── .env               # Environment variables
│
└── frontend/
    └── src/
        ├── components/    # Navbar, Footer, FoodCard
        ├── context/       # AuthContext, CartContext
        ├── pages/         # All pages
        │   └── admin/     # Admin pages
        └── App.js
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v16+
- MongoDB running locally (or MongoDB Atlas)

### 1. Backend Setup

```bash
cd backend
npm install
```

Edit `.env` if needed:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/food_delivery
JWT_SECRET=food_delivery_secret_key_2024
```

Seed demo data:
```bash
node seeder.js
```

Start backend:
```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

App runs at: **http://localhost:3000**

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@fooddelivery.com | admin123 |
| User | john@example.com | user123 |

> Or use the **Demo User / Demo Admin** buttons on the login page!

---

## 📸 Pages

- `/` — Home with hero, categories, featured foods
- `/menu` — Full menu with search & filters
- `/food/:id` — Food detail page
- `/cart` — Shopping cart
- `/checkout` — Place order
- `/orders` — My orders list
- `/orders/:id` — Order detail with tracker
- `/profile` — Edit profile
- `/admin` — Admin dashboard
- `/admin/foods` — Manage foods
- `/admin/orders` — Manage orders
- `/admin/users` — Manage users
