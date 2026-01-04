# Backend Setup Guide

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (MongoDB Compass or MongoDB Atlas)
- Postman (for API testing)

## Installation Steps

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Variables

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update `.env` with your MongoDB connection string:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/event-management
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

### 3. MongoDB Setup

#### Option A: Local MongoDB (MongoDB Compass)
1. Install MongoDB locally
2. Start MongoDB service
3. Open MongoDB Compass
4. Connect to: `mongodb://localhost:27017`
5. Create database: `event-management`

#### Option B: MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGO_URI` in `.env` file

### 4. Run the Server

#### Development (with nodemon - auto-restart):
```bash
npm run dev
```

#### Production:
```bash
npm start
```

Server will run on: `http://localhost:5000`

### 5. Test the Server

Visit: `http://localhost:5000/api/health`

You should see:
```json
{
  "success": true,
  "message": "Backend server is running",
  "timestamp": "2025-01-XX..."
}
```

## API Endpoints

### Authentication APIs

#### Register User
- **POST** `/api/auth/register`
- Body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
- **POST** `/api/auth/login`
- Body:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- Returns JWT token

### Event APIs

#### Create Event (Protected - Admin/Organizer)
- **POST** `/api/events`
- Headers: `Authorization: Bearer <token>`
- Body:
```json
{
  "title": "Tech Conference 2025",
  "description": "Annual tech conference",
  "date": "2025-06-15",
  "time": "10:00 AM",
  "location": "Convention Center",
  "price": 100,
  "availableSeats": 500,
  "image": "https://example.com/image.jpg"
}
```

#### Get All Events
- **GET** `/api/events`
- Public endpoint

#### Get Event by ID
- **GET** `/api/events/:id`
- Public endpoint

#### Update Event (Protected - Admin/Organizer)
- **PUT** `/api/events/:id`
- Headers: `Authorization: Bearer <token>`

#### Delete Event (Protected - Admin/Organizer)
- **DELETE** `/api/events/:id`
- Headers: `Authorization: Bearer <token>`

### Booking APIs

#### Create Booking (Protected)
- **POST** `/api/bookings`
- Headers: `Authorization: Bearer <token>`
- Body:
```json
{
  "eventId": "event_id_here",
  "numberOfTickets": 2
}
```

#### Get User Bookings (Protected)
- **GET** `/api/bookings/user/:userId`
- Headers: `Authorization: Bearer <token>`

## Testing with Postman

1. **Import Collection**: Create a new collection in Postman
2. **Set Base URL**: `http://localhost:5000`
3. **Test Flow**:
   - Register a user → Get token
   - Login → Get token
   - Create event (use token in Authorization header)
   - Get all events
   - Create booking (use token)
   - Get user bookings (use token)

### Postman Authorization Setup

1. Go to **Authorization** tab
2. Select **Bearer Token**
3. Paste your JWT token from login/register response

## MongoDB Collections

The following collections will be created automatically:

- **users** - User accounts
- **events** - Event listings
- **bookings** - Booking records

## Troubleshooting

### MongoDB Connection Error
- Check if MongoDB is running
- Verify `MONGO_URI` in `.env` file
- Check MongoDB Compass connection

### Port Already in Use
- Change `PORT` in `.env` file
- Or kill the process using port 5000

### JWT Token Error
- Make sure `JWT_SECRET` is set in `.env`
- Token expires after 30 days

## Project Structure

```
backend/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── eventController.js  # Event CRUD logic
│   └── bookingController.js # Booking logic
├── middleware/
│   ├── auth.js             # JWT authentication
│   └── errorHandler.js     # Error handling
├── models/
│   ├── User.js             # User schema
│   ├── Event.js            # Event schema
│   └── Booking.js         # Booking schema
├── routes/
│   ├── authRoutes.js       # Auth endpoints
│   ├── eventRoutes.js     # Event endpoints
│   └── bookingRoutes.js    # Booking endpoints
├── .env                    # Environment variables (create from .env.example)
├── .env.example           # Environment template
├── server.js              # Express server
└── package.json           # Dependencies
```

## Next Steps

1. Connect your React frontend to these APIs
2. Use Axios or Fetch to make API calls
3. Store JWT token in localStorage or cookies
4. Add token to Authorization header for protected routes

