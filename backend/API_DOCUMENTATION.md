# Event Management API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_token>
```

---

## Authentication APIs

### 1. Register User
**POST** `/api/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### 2. Login User
**POST** `/api/auth/login`

**Request Body:**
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
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### 3. Get Current User
**GET** `/api/auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

## Event Management APIs

### 1. Create Event
**POST** `/api/events`

**Access:** Admin or Organizer only

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Summer Music Festival",
  "description": "A great music festival with top artists",
  "date": "2025-07-15",
  "time": "18:00",
  "location": "Central Park, New York",
  "price": 50,
  "availableSeats": 1000,
  "image": "https://example.com/image.jpg"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "_id": "event_id",
    "title": "Summer Music Festival",
    "description": "A great music festival with top artists",
    "date": "2025-07-15T00:00:00.000Z",
    "time": "18:00",
    "location": "Central Park, New York",
    "price": 50,
    "availableSeats": 1000,
    "image": "https://example.com/image.jpg",
    "createdBy": "user_id",
    "createdAt": "2025-01-20T10:00:00.000Z",
    "updatedAt": "2025-01-20T10:00:00.000Z"
  }
}
```

### 2. Get All Events
**GET** `/api/events`

**Access:** Public

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "event_id",
      "title": "Summer Music Festival",
      "description": "A great music festival",
      "date": "2025-07-15T00:00:00.000Z",
      "time": "18:00",
      "location": "Central Park, New York",
      "price": 50,
      "availableSeats": 1000,
      "image": "https://example.com/image.jpg",
      "createdBy": {
        "_id": "user_id",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2025-01-20T10:00:00.000Z",
      "updatedAt": "2025-01-20T10:00:00.000Z"
    }
  ]
}
```

### 3. Get Event by ID
**GET** `/api/events/:id`

**Access:** Public

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "event_id",
    "title": "Summer Music Festival",
    "description": "A great music festival",
    "date": "2025-07-15T00:00:00.000Z",
    "time": "18:00",
    "location": "Central Park, New York",
    "price": 50,
    "availableSeats": 1000,
    "image": "https://example.com/image.jpg",
    "createdBy": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

### 4. Update Event
**PUT** `/api/events/:id`

**Access:** Admin or Organizer (only creator or admin can update)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Updated Event Title",
  "availableSeats": 950
}
```

**Response:**
```json
{
  "success": true,
  "message": "Event updated successfully",
  "data": {
    "_id": "event_id",
    "title": "Updated Event Title",
    "availableSeats": 950,
    ...
  }
}
```

### 5. Delete Event
**DELETE** `/api/events/:id`

**Access:** Admin or Organizer (only creator or admin can delete)

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Event deleted successfully"
}
```

---

## Booking APIs

### 1. Create Booking
**POST** `/api/bookings`

**Access:** Authenticated users

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "eventId": "event_id",
  "numberOfTickets": 2
}
```

**Response:**
```json
{
  "success": true,
  "message": "Booking created successfully",
  "data": {
    "_id": "booking_id",
    "user": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "event": {
      "_id": "event_id",
      "title": "Summer Music Festival",
      "date": "2025-07-15T00:00:00.000Z",
      "time": "18:00",
      "location": "Central Park, New York",
      "price": 50
    },
    "numberOfTickets": 2,
    "totalAmount": 100,
    "bookingDate": "2025-01-20T10:00:00.000Z",
    "status": "confirmed"
  }
}
```

### 2. Get Bookings by User
**GET** `/api/bookings/user/:userId`

**Access:** User can only see their own bookings, Admin can see all

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "booking_id",
      "user": {
        "_id": "user_id",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "event": {
        "_id": "event_id",
        "title": "Summer Music Festival",
        "date": "2025-07-15T00:00:00.000Z",
        "time": "18:00",
        "location": "Central Park, New York",
        "price": 50,
        "image": "https://example.com/image.jpg"
      },
      "numberOfTickets": 2,
      "totalAmount": 100,
      "bookingDate": "2025-01-20T10:00:00.000Z",
      "status": "confirmed"
    }
  ]
}
```

### 3. Get Bookings by Event
**GET** `/api/bookings/event/:eventId`

**Access:** Admin or Organizer (organizer can only see bookings for their events)

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "_id": "booking_id",
      "user": {
        "_id": "user_id",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "event": {
        "_id": "event_id",
        "title": "Summer Music Festival",
        "date": "2025-07-15T00:00:00.000Z",
        "time": "18:00",
        "location": "Central Park, New York"
      },
      "numberOfTickets": 2,
      "totalAmount": 100,
      "bookingDate": "2025-01-20T10:00:00.000Z",
      "status": "confirmed"
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized, no token"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied. Admin or Organizer access required."
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Event not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Server Error"
}
```

---

## User Roles

- **user**: Regular user, can book events
- **organizer**: Can create and manage their own events
- **admin**: Full access to all events and bookings


