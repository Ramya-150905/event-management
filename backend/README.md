# Event Management Backend API

Complete Node.js, Express.js, and MongoDB backend for Event Management System.

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js              # MongoDB connection
├── models/
│   ├── User.js            # User model
│   ├── Event.js           # Event model
│   ├── Booking.js         # Booking model
│   ├── Service.js         # Service model
│   ├── Package.js         # Package model
│   └── Contact.js         # Contact model
├── controllers/
│   ├── authController.js  # Authentication logic
│   ├── eventController.js # Event management logic
│   ├── bookingController.js # Booking logic
│   ├── serviceController.js
│   ├── packageController.js
│   └── contactController.js
├── routes/
│   ├── authRoutes.js
│   ├── eventRoutes.js
│   ├── bookingRoutes.js
│   ├── serviceRoutes.js
│   ├── packageRoutes.js
│   └── contactRoutes.js
├── middleware/
│   ├── auth.js            # JWT authentication
│   └── errorHandler.js     # Error handling
├── .env                    # Environment variables
├── server.js               # Main server file
└── package.json
```

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/event-management
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

**Note:** Copy `.env.example` to `.env` and update the values.

### 3. Start MongoDB

Make sure MongoDB is running on your system:
- Local MongoDB: `mongod` (if installed locally)
- Or use MongoDB Atlas (cloud)

### 4. Run the Server

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

Server will start on `http://localhost:5000`

## 📡 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Events

- `GET /api/events` - Get all events (Public)
- `GET /api/events/:id` - Get event by ID (Public)
- `POST /api/events` - Create event (Admin/Organizer)
- `PUT /api/events/:id` - Update event (Admin/Organizer)
- `DELETE /api/events/:id` - Delete event (Admin/Organizer)

### Bookings

- `POST /api/bookings` - Create booking (Authenticated)
- `GET /api/bookings/user/:userId` - Get bookings by user (User/Admin)
- `GET /api/bookings/event/:eventId` - Get bookings by event (Admin/Organizer)

### Services

- `GET /api/services` - Get all services (Public)
- `GET /api/services/:id` - Get single service (Public)
- `POST /api/services` - Create service (Admin)
- `PUT /api/services/:id` - Update service (Admin)
- `DELETE /api/services/:id` - Delete service (Admin)

### Packages

- `GET /api/packages` - Get all packages (Public)
- `GET /api/packages/:id` - Get single package (Public)
- `POST /api/packages` - Create package (Admin)
- `PUT /api/packages/:id` - Update package (Admin)
- `DELETE /api/packages/:id` - Delete package (Admin)

### Contact

- `POST /api/contact` - Submit contact form (Public)
- `GET /api/contact` - Get all contacts (Admin)
- `GET /api/contact/:id` - Get single contact (Admin)
- `PUT /api/contact/:id` - Update contact (Admin)
- `DELETE /api/contact/:id` - Delete contact (Admin)

## 🧪 Testing with Postman

### 1. Signup Request

**POST** `http://localhost:5000/api/auth/signup`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### 2. Login Request

**POST** `http://localhost:5000/api/auth/login`

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### 3. Create Service (Admin)

**POST** `http://localhost:5000/api/services`

**Headers:**
```
Authorization: Bearer <your_jwt_token>
Content-Type: application/json
```

**Body:**
```json
{
  "title": "Corporate Events",
  "description": "Professional corporate event planning",
  "image": "https://example.com/image.jpg",
  "features": ["Venue Selection", "Catering", "AV Setup"],
  "category": "corporate"
}
```

### 4. Get All Services

**GET** `http://localhost:5000/api/services`

No authentication required.

### 5. Submit Contact Form

**POST** `http://localhost:5000/api/contact`

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1234567890",
  "eventType": "Wedding",
  "eventDate": "2025-06-15",
  "message": "Interested in wedding planning services"
}
```

## 🔐 Authentication

For protected routes, include JWT token in headers:

```
Authorization: Bearer <your_jwt_token>
```

## 📊 MongoDB Compass

1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Select database: `eventmanagement`
4. View collections:
   - `users`
   - `events`
   - `bookings`
   - `services`
   - `packages`
   - `contacts`

## ✅ Features

- ✅ User authentication (Register/Login)
- ✅ JWT token-based authentication
- ✅ Password encryption with bcrypt
- ✅ Role-based access control (User, Admin, Organizer)
- ✅ Event management (CRUD)
- ✅ Booking system with seat management
- ✅ Full CRUD operations
- ✅ Admin/Organizer role protection
- ✅ Centralized error handling
- ✅ MongoDB integration
- ✅ Clean MVC architecture
- ✅ Environment configuration

## 🛠️ Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- cors


