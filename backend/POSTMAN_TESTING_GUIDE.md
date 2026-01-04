# Postman Testing Guide for Event Management API

## Setup

1. **Import Environment Variables in Postman:**
   - Create a new environment
   - Add variable: `base_url` = `http://localhost:5000`
   - Add variable: `token` = (will be set after login)

2. **Base URL:** `{{base_url}}/api`

---

## Step-by-Step Testing

### 1. Register a User

**Request:**
- Method: `POST`
- URL: `{{base_url}}/api/auth/register`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response:**
- Status: `201 Created`
- Body contains: `token`, `user` object

**Save the token** to your Postman environment variable `token`

---

### 2. Login User

**Request:**
- Method: `POST`
- URL: `{{base_url}}/api/auth/login`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response:**
- Status: `200 OK`
- Body contains: `token`, `user` object

**Update the token** in your Postman environment

---

### 3. Get Current User (Test Authentication)

**Request:**
- Method: `GET`
- URL: `{{base_url}}/api/auth/me`
- Headers:
  - `Authorization: Bearer {{token}}`

**Expected Response:**
- Status: `200 OK`
- Body contains: `user` object

---

### 4. Create an Event (Admin/Organizer)

**First, create an admin user manually in MongoDB or update existing user role to "admin" or "organizer"**

**Request:**
- Method: `POST`
- URL: `{{base_url}}/api/events`
- Headers:
  - `Authorization: Bearer {{token}}`
  - `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "title": "Summer Music Festival",
  "description": "A great music festival with top artists performing live",
  "date": "2025-07-15",
  "time": "18:00",
  "location": "Central Park, New York",
  "price": 50,
  "availableSeats": 1000,
  "image": "https://images.unsplash.com/photo-1470229538611-16ba8c7ffbd7"
}
```

**Expected Response:**
- Status: `201 Created`
- Body contains: `data` object with event details

**Save the event `_id`** for next steps

---

### 5. Get All Events

**Request:**
- Method: `GET`
- URL: `{{base_url}}/api/events`
- Headers: None required (Public endpoint)

**Expected Response:**
- Status: `200 OK`
- Body contains: `count` and `data` array with all events

---

### 6. Get Event by ID

**Request:**
- Method: `GET`
- URL: `{{base_url}}/api/events/:id`
  - Replace `:id` with actual event ID from step 4
- Headers: None required (Public endpoint)

**Expected Response:**
- Status: `200 OK`
- Body contains: `data` object with event details

---

### 7. Update Event

**Request:**
- Method: `PUT`
- URL: `{{base_url}}/api/events/:id`
  - Replace `:id` with actual event ID
- Headers:
  - `Authorization: Bearer {{token}}`
  - `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "title": "Updated Summer Music Festival",
  "availableSeats": 950
}
```

**Expected Response:**
- Status: `200 OK`
- Body contains: `data` object with updated event

---

### 8. Create a Booking

**Request:**
- Method: `POST`
- URL: `{{base_url}}/api/bookings`
- Headers:
  - `Authorization: Bearer {{token}}`
  - `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "eventId": "event_id_here",
  "numberOfTickets": 2
}
```

**Expected Response:**
- Status: `201 Created`
- Body contains: `data` object with booking details
- **Note:** Available seats for the event will be reduced automatically

**Save the booking `_id`** and `user._id` for next steps

---

### 9. Get Bookings by User

**Request:**
- Method: `GET`
- URL: `{{base_url}}/api/bookings/user/:userId`
  - Replace `:userId` with actual user ID
- Headers:
  - `Authorization: Bearer {{token}}`

**Expected Response:**
- Status: `200 OK`
- Body contains: `count` and `data` array with user's bookings

---

### 10. Get Bookings by Event (Admin/Organizer)

**Request:**
- Method: `GET`
- URL: `{{base_url}}/api/bookings/event/:eventId`
  - Replace `:eventId` with actual event ID
- Headers:
  - `Authorization: Bearer {{token}}` (Admin/Organizer token)

**Expected Response:**
- Status: `200 OK`
- Body contains: `count` and `data` array with all bookings for that event

---

### 11. Delete Event

**Request:**
- Method: `DELETE`
- URL: `{{base_url}}/api/events/:id`
  - Replace `:id` with actual event ID
- Headers:
  - `Authorization: Bearer {{token}}` (Admin/Organizer token)

**Expected Response:**
- Status: `200 OK`
- Body contains: `success: true` and `message`

---

## Testing Error Cases

### 1. Register with Existing Email
- Should return: `400 Bad Request` - "User already exists with this email"

### 2. Login with Wrong Password
- Should return: `401 Unauthorized` - "Invalid credentials"

### 3. Access Protected Route Without Token
- Should return: `401 Unauthorized` - "Not authorized, no token"

### 4. Create Event as Regular User
- Should return: `403 Forbidden` - "Access denied. Admin or Organizer access required."

### 5. Book More Tickets Than Available
- Should return: `400 Bad Request` - "Only X seats available"

### 6. Get Event with Invalid ID
- Should return: `404 Not Found` - "Event not found"

---

## Postman Collection Setup

### Create a Collection:

1. **Create Collection:** "Event Management API"
2. **Add Folder:** "Authentication"
3. **Add Folder:** "Events"
4. **Add Folder:** "Bookings"

### Add Pre-request Script (for authenticated requests):

In collection settings, add this script to automatically set token:

```javascript
if (pm.environment.get("token")) {
    pm.request.headers.add({
        key: "Authorization",
        value: "Bearer " + pm.environment.get("token")
    });
}
```

### Add Tests Script (for login/register):

Add this to automatically save token:

```javascript
if (pm.response.code === 200 || pm.response.code === 201) {
    const response = pm.response.json();
    if (response.token) {
        pm.environment.set("token", response.token);
        console.log("Token saved:", response.token);
    }
}
```

---

## Quick Test Checklist

- [ ] Register user
- [ ] Login user
- [ ] Get current user (test auth)
- [ ] Create event (as admin/organizer)
- [ ] Get all events
- [ ] Get event by ID
- [ ] Update event
- [ ] Create booking
- [ ] Get bookings by user
- [ ] Get bookings by event (admin/organizer)
- [ ] Delete event
- [ ] Test error cases

---

## MongoDB Compass Verification

After testing, verify data in MongoDB Compass:

1. **Connect to:** `mongodb://localhost:27017`
2. **Database:** `event-management`
3. **Collections to check:**
   - `users` - Should have registered users
   - `events` - Should have created events
   - `bookings` - Should have booking records

**Note:** Check that:
- Passwords are hashed (not plain text)
- Event `availableSeats` reduced after booking
- Booking references user and event IDs correctly
