# Quick Start Guide

## 🚀 Setup in 5 Minutes

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Setup Environment Variables
1. Copy `.env.example` to `.env`:
   ```bash
   # Windows PowerShell
   Copy-Item .env.example .env
   
   # Or manually create .env file with:
   ```

2. Edit `.env` file:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://localhost:27017/event-management
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   ```

### Step 3: Start MongoDB
- **Option A**: Local MongoDB
  - Make sure MongoDB is installed and running
  - Open MongoDB Compass
  - Connect to: `mongodb://localhost:27017`

- **Option B**: MongoDB Atlas (Cloud)
  - Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
  - Create a free cluster
  - Get connection string
  - Update `MONGO_URI` in `.env`

### Step 4: Run the Server
```bash
npm run dev
```

Server will start on: `http://localhost:5000`

### Step 5: Test the API
Visit: `http://localhost:5000/api/health`

## 📋 API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create event (Admin/Organizer)
- `PUT /api/events/:id` - Update event (Admin/Organizer)
- `DELETE /api/events/:id` - Delete event (Admin/Organizer)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/user/:userId` - Get user bookings

## 🧪 Test with Postman

### 1. Register User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### 2. Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Copy the `token` from response.

### 3. Create Event (Use token)
```
POST http://localhost:5000/api/events
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "title": "Tech Conference 2025",
  "description": "Annual tech conference",
  "date": "2025-06-15",
  "time": "10:00 AM",
  "location": "Convention Center",
  "price": 100,
  "availableSeats": 500
}
```

### 4. Get All Events
```
GET http://localhost:5000/api/events
```

## 📊 View Data in MongoDB Compass

1. Open MongoDB Compass
2. Connect to your MongoDB (local or Atlas)
3. Select database: `event-management`
4. View collections:
   - `users`
   - `events`
   - `bookings`

## ✅ You're All Set!

Your backend is ready to connect with your React frontend.

