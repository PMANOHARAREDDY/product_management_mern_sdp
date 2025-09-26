# Product Wishlist Manager with Shopping Bot

A full-stack MERN application for managing product wishlists with price tracking, alerts, and a chatbot for finding deals.

## Features

- Product CRUD operations with categories and price history
- Wishlist management
- Price alerts and notifications for price drops
- Enhanced search and filtering (by name, category, price)
- User profiles
- Deals page for current deals
- Shopping chatbot for deal recommendations
- Notifications system

## Tech Stack

- Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt
- Frontend: React, Axios, React Router, JWT-decode

## Setup

1. Clone the repository.
2. Set up MongoDB (local or Atlas) and update `backend/.env` with your MONGO_URI and JWT_SECRET.
3. Install backend dependencies: `cd backend && npm install`
4. Install frontend dependencies: `cd frontend && npm install`
5. Start backend: `cd backend && npm start`
6. Start frontend: `cd frontend && npm start`

## API Endpoints

- `/api/auth`: User registration/login/me
- `/api/products`: CRUD for products, deals
- `/api/wishlists`: CRUD for wishlists
- `/api/alerts`: Get alerts, mark as read
- `/api/chatbot/chat`: Chat with bot

## Usage

- Register/Login to access the app.
- Add products with name, URL, current/desired price, category.
- View price history and edit products.
- Create wishlists by selecting products.
- View notifications for price drops.
- Check deals page for current deals.
- Use chatbot to ask for deals (e.g., "find deals").
- Update profile information.
