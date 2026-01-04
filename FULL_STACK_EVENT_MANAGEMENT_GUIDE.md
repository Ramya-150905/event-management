# Full-Stack Event Management Application
## Complete Technical Documentation

---

## 1. Authentication Flow

### 1.1 User Signup Process

#### Frontend (React)
1. **User Input Collection**
   - User fills form with: `name`, `email`, `password`
   - React state manages form data: `useState({ name: '', email: '', password: '' })`
   - Client-side validation checks:
     - Email format validation
     - Password minimum length (8 characters)
     - Required fields not empty

2. **API Request**
   ```javascript
   // React Component
   const handleSignup = async (e) => {
     e.preventDefault();
     const response = await fetch('http://localhost:5000/api/auth/signup', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({ name, email, password })
     });
     const data = await response.json();
     if (data.success) {
       navigate('/login');
     }
   };
   ```

#### Backend (Node.js/Express)
1. **Route Handler** (`/api/auth/signup`)
   - Receives POST request with user data
   - Validates request body structure

2. **Database Check**
   ```javascript
   // Check if email already exists
   const existingUser = await User.findOne({ email });
   if (existingUser) {
     return res.status(400).json({ 
       success: false, 
       message: 'Email already registered' 
     });
   }
   ```

3. **Password Encryption**
   ```javascript
   // Using bcrypt for password hashing
   const saltRounds = 10;
   const hashedPassword = await bcrypt.hash(password, saltRounds);
   ```

4. **User Creation**
   ```javascript
   // Create new user document
   const newUser = new User({
     name,
     email,
     password: hashedPassword,
     role: 'user', // default role
     createdAt: new Date()
   });
   await newUser.save();
   ```

5. **Response**
   ```javascript
   res.status(201).json({
     success: true,
     message: 'User registered successfully',
     user: { id: newUser._id, name: newUser.name, email: newUser.email }
   });
   ```

#### Frontend Response Handling
- On success: Show success message, redirect to `/login`
- On error: Display error message (email exists, validation failed)

---

### 1.2 User Login Process

#### Frontend (React)
1. **User Input**
   - User enters `email` and `password`
   - Form validation ensures fields are not empty

2. **API Request**
   ```javascript
   const handleLogin = async (e) => {
     e.preventDefault();
     const response = await fetch('http://localhost:5000/api/auth/login', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({ email, password })
     });
     const data = await response.json();
     if (data.success) {
       localStorage.setItem('token', data.token);
       localStorage.setItem('user', JSON.stringify(data.user));
       navigate('/home');
     }
   };
   ```

#### Backend (Node.js/Express)
1. **Route Handler** (`/api/auth/login`)
   - Receives email and password

2. **User Lookup**
   ```javascript
   const user = await User.findOne({ email });
   if (!user) {
     return res.status(401).json({ 
       success: false, 
       message: 'Invalid credentials' 
     });
   }
   ```

3. **Password Verification**
   ```javascript
   // Compare plain password with hashed password
   const isPasswordValid = await bcrypt.compare(password, user.password);
   if (!isPasswordValid) {
     return res.status(401).json({ 
       success: false, 
       message: 'Invalid credentials' 
     });
   }
   ```

4. **JWT Token Generation**
   ```javascript
   // Generate JWT token
   const token = jwt.sign(
     { userId: user._id, email: user.email, role: user.role },
     process.env.JWT_SECRET,
     { expiresIn: '7d' }
   );
   ```

5. **Response**
   ```javascript
   res.status(200).json({
     success: true,
     message: 'Login successful',
     token,
     user: { id: user._id, name: user.name, email: user.email, role: user.role }
   });
   ```

#### Frontend State Management
- Store JWT token in `localStorage`
- Store user data in `localStorage` or React Context
- Set authenticated state: `setIsAuthenticated(true)`
- Redirect to `/home` or dashboard
- Add token to all subsequent API requests via headers

---

## 2. Services & Packages Flow

### 2.1 Backend Storage (MongoDB)

#### Database Structure
```javascript
// Services Collection Schema
{
  _id: ObjectId,
  title: "Corporate Events",
  description: "Professional corporate event planning",
  image: "https://example.com/corporate.jpg",
  features: ["Venue Selection", "Catering", "AV Setup"],
  category: "corporate",
  createdAt: Date,
  updatedAt: Date
}

// Packages Collection Schema
{
  _id: ObjectId,
  name: "Premium Wedding Package",
  price: 50000,
  description: "Complete wedding planning solution",
  services: ["Venue", "Catering", "Photography", "Decoration"],
  duration: "Full Day",
  image: "https://example.com/wedding.jpg",
  category: "wedding",
  createdAt: Date
}
```

#### Backend API Endpoints
```javascript
// GET /api/services - Fetch all services
router.get('/services', async (req, res) => {
  try {
    const services = await Service.find({});
    res.json({ success: true, data: services });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/packages - Fetch all packages
router.get('/packages', async (req, res) => {
  try {
    const packages = await Package.find({});
    res.json({ success: true, data: packages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
```

### 2.2 Frontend Display (React)

#### Data Fetching
```javascript
// React Component
const [services, setServices] = useState([]);
const [packages, setPackages] = useState([]);

useEffect(() => {
  // Fetch services
  fetch('http://localhost:5000/api/services')
    .then(res => res.json())
    .then(data => {
      if (data.success) setServices(data.data);
    });

  // Fetch packages
  fetch('http://localhost:5000/api/packages')
    .then(res => res.json())
    .then(data => {
      if (data.success) setPackages(data.data);
    });
}, []);
```

#### Dynamic Rendering
```javascript
// Services Component
return (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {services.map(service => (
      <div key={service._id} className="card">
        <img src={service.image} alt={service.title} />
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <ul>
          {service.features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);
```

#### Example Services
- **Corporate Events**: Business conferences, product launches, team building
- **Weddings**: Full wedding planning, ceremonies, receptions
- **Birthday Parties**: Kids parties, milestone celebrations
- **Baby Showers**: Gender reveals, baby showers
- **Family Events**: Reunions, anniversaries

---

## 3. Contact Form Flow

### 3.1 Frontend Submission (React)

#### Form Structure
```javascript
const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
  eventType: '',
  eventDate: '',
  message: ''
});

const handleSubmit = async (e) => {
  e.preventDefault();
  
  // Client-side validation
  if (!name || !email || !message) {
    setError('Please fill all required fields');
    return;
  }

  // API call
  const response = await fetch('http://localhost:5000/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });

  const data = await response.json();
  if (data.success) {
    setSuccess('Message sent successfully!');
    setFormData({ name: '', email: '', phone: '', eventType: '', eventDate: '', message: '' });
  }
};
```

### 3.2 Backend Processing (Node.js)

#### Route Handler
```javascript
// POST /api/contact
router.post('/contact', async (req, res) => {
  try {
    const { name, email, phone, eventType, eventDate, message } = req.body;

    // Server-side validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required'
      });
    }

    // Create contact document
    const contact = new Contact({
      name,
      email,
      phone: phone || '',
      eventType: eventType || '',
      eventDate: eventDate || null,
      message,
      status: 'new', // new, read, replied
      createdAt: new Date()
    });

    await contact.save();

    res.status(201).json({
      success: true,
      message: 'Contact form submitted successfully',
      contactId: contact._id
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
```

### 3.3 Admin Dashboard View

#### Backend API
```javascript
// GET /api/admin/contacts - Protected route (admin only)
router.get('/admin/contacts', authenticateAdmin, async (req, res) => {
  try {
    const contacts = await Contact.find({})
      .sort({ createdAt: -1 }) // Latest first
      .limit(50);
    
    res.json({ success: true, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
```

#### Frontend Admin View
```javascript
// Admin Dashboard Component
const [contacts, setContacts] = useState([]);

useEffect(() => {
  const token = localStorage.getItem('token');
  fetch('http://localhost:5000/api/admin/contacts', {
    headers: { 'Authorization': `Bearer ${token}` }
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) setContacts(data.data);
    });
}, []);

// Display in table
return (
  <table>
    <thead>
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Phone</th>
        <th>Event Type</th>
        <th>Date</th>
        <th>Message</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {contacts.map(contact => (
        <tr key={contact._id}>
          <td>{contact.name}</td>
          <td>{contact.email}</td>
          <td>{contact.phone}</td>
          <td>{contact.eventType}</td>
          <td>{contact.eventDate}</td>
          <td>{contact.message}</td>
          <td>{contact.status}</td>
          <td>
            <button onClick={() => markAsRead(contact._id)}>Mark Read</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);
```

---

## 4. Database Structure (MongoDB)

### 4.1 Collections Overview

#### Users Collection
```javascript
{
  _id: ObjectId("..."),
  name: "John Doe",
  email: "john@example.com",
  password: "$2b$10$hashedPassword...", // bcrypt hash
  role: "user" | "admin",
  createdAt: ISODate("2025-01-15T10:00:00Z"),
  updatedAt: ISODate("2025-01-15T10:00:00Z")
}
```
**Purpose**: Store user authentication and profile data
**Single Responsibility**: User management and authentication

#### Services Collection
```javascript
{
  _id: ObjectId("..."),
  title: "Corporate Events",
  description: "Professional event planning for businesses",
  image: "https://example.com/image.jpg",
  features: ["Venue Selection", "Catering", "AV Setup"],
  category: "corporate",
  isActive: true,
  createdAt: ISODate("2025-01-15T10:00:00Z"),
  updatedAt: ISODate("2025-01-15T10:00:00Z")
}
```
**Purpose**: Store available event services
**Single Responsibility**: Service catalog management

#### Packages Collection
```javascript
{
  _id: ObjectId("..."),
  name: "Premium Wedding Package",
  price: 50000,
  description: "Complete wedding planning solution",
  services: ["Venue", "Catering", "Photography"],
  duration: "Full Day",
  image: "https://example.com/image.jpg",
  category: "wedding",
  isActive: true,
  createdAt: ISODate("2025-01-15T10:00:00Z")
}
```
**Purpose**: Store event packages with pricing
**Single Responsibility**: Package and pricing management

#### Contact Collection
```javascript
{
  _id: ObjectId("..."),
  name: "Jane Smith",
  email: "jane@example.com",
  phone: "+1234567890",
  eventType: "Wedding",
  eventDate: ISODate("2025-06-15T00:00:00Z"),
  message: "Interested in wedding planning services",
  status: "new" | "read" | "replied",
  createdAt: ISODate("2025-01-15T10:00:00Z")
}
```
**Purpose**: Store contact form submissions
**Single Responsibility**: Contact inquiry management

#### Events Collection (Admin)
```javascript
{
  _id: ObjectId("..."),
  name: "Corporate Gala Night",
  date: ISODate("2025-02-15T00:00:00Z"),
  client: "Silverline Corp",
  status: "Upcoming" | "Completed",
  location: "Grand Royal Ballroom",
  town: "New York, NY",
  image: "https://example.com/image.jpg",
  description: "Black-tie awards gala",
  review: {
    text: "Flawless coordination",
    rating: 5
  },
  createdAt: ISODate("2025-01-15T10:00:00Z"),
  updatedAt: ISODate("2025-01-15T10:00:00Z")
}
```
**Purpose**: Store admin-managed events
**Single Responsibility**: Event planning and management

### 4.2 Database Design Principles

1. **Single Responsibility**: Each collection handles one specific domain
2. **Normalization**: Avoid data duplication across collections
3. **Indexing**: Create indexes on frequently queried fields (email, status, date)
4. **Relationships**: Use references (ObjectId) when needed, but keep collections independent
5. **Timestamps**: Include `createdAt` and `updatedAt` for audit trails

---

## 5. Professional Suggestions to Improve Project Quality

### 5.1 Security Improvements

#### Password Encryption
```javascript
// Use bcrypt with salt rounds
const bcrypt = require('bcrypt');
const saltRounds = 10;
const hashedPassword = await bcrypt.hash(password, saltRounds);
```

#### JWT Authentication
```javascript
// Generate token
const jwt = require('jsonwebtoken');
const token = jwt.sign(
  { userId: user._id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

// Middleware for protected routes
const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Access denied' });
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
};
```

#### Protected Routes (Frontend)
```javascript
// React Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const isAuthenticated = !!token;
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  return children;
};

// Usage
<Route path="/admin" element={
  <ProtectedRoute>
    <AdminDashboard />
  </ProtectedRoute>
} />
```

#### Environment Variables
```javascript
// .env file (never commit to git)
JWT_SECRET=your_super_secret_key_here
MONGODB_URI=mongodb://localhost:27017/eventmanagement
PORT=5000
NODE_ENV=production
```

### 5.2 Backend Architecture Improvements

#### Separate Routes, Controllers, Models

**Project Structure:**
```
backend/
  ├── models/
  │   ├── User.js
  │   ├── Service.js
  │   ├── Package.js
  │   └── Contact.js
  ├── controllers/
  │   ├── authController.js
  │   ├── serviceController.js
  │   └── contactController.js
  ├── routes/
  │   ├── authRoutes.js
  │   ├── serviceRoutes.js
  │   └── contactRoutes.js
  ├── middleware/
  │   ├── authenticate.js
  │   └── errorHandler.js
  └── server.js
```

**Example Controller:**
```javascript
// controllers/authController.js
const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // Validation and user creation logic
    const user = await User.create({ name, email, password: hashedPassword });
    res.status(201).json({ success: true, user });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
```

**Example Route:**
```javascript
// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { signup, login } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);

module.exports = router;
```

#### Central Error Handling
```javascript
// middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'development' ? err.stack : {}
  });
};

// Usage in server.js
app.use(errorHandler);
```

### 5.3 Admin Features Enhancement

#### View Bookings
```javascript
// Backend API
router.get('/admin/bookings', authenticateAdmin, async (req, res) => {
  const bookings = await Booking.find({})
    .populate('userId', 'name email')
    .populate('packageId', 'name price')
    .sort({ createdAt: -1 });
  res.json({ success: true, data: bookings });
});
```

#### View Contact Messages
```javascript
// Already implemented in section 3.3
// Add filtering and search
router.get('/admin/contacts', authenticateAdmin, async (req, res) => {
  const { status, search } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } }
    ];
  }
  const contacts = await Contact.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, data: contacts });
});
```

#### Add/Edit Services & Packages
```javascript
// POST /api/admin/services
router.post('/admin/services', authenticateAdmin, async (req, res) => {
  const service = await Service.create(req.body);
  res.json({ success: true, data: service });
});

// PUT /api/admin/services/:id
router.put('/admin/services/:id', authenticateAdmin, async (req, res) => {
  const service = await Service.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  res.json({ success: true, data: service });
});
```

### 5.4 Performance Improvements

#### API Validation
```javascript
// Use express-validator
const { body, validationResult } = require('express-validator');

router.post('/signup',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }),
    body('name').trim().notEmpty()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    // Continue with signup
  }
);
```

#### Pagination for Services
```javascript
// Backend
router.get('/services', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 9;
  const skip = (page - 1) * limit;

  const services = await Service.find({})
    .skip(skip)
    .limit(limit);
  
  const total = await Service.countDocuments();

  res.json({
    success: true,
    data: services,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  });
});
```

#### Loading States (Frontend)
```javascript
// React Component
const [services, setServices] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/services');
      const data = await response.json();
      if (data.success) {
        setServices(data.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetchServices();
}, []);

if (loading) return <div>Loading...</div>;
if (error) return <div>Error: {error}</div>;
```

#### Database Indexing
```javascript
// In User model
userSchema.index({ email: 1 }, { unique: true });

// In Contact model
contactSchema.index({ createdAt: -1 });
contactSchema.index({ status: 1 });

// In Service model
serviceSchema.index({ category: 1 });
serviceSchema.index({ isActive: 1 });
```

---

## 6. Complete API Endpoints Summary

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout (optional)

### Services & Packages
- `GET /api/services` - Get all services (with pagination)
- `GET /api/services/:id` - Get single service
- `GET /api/packages` - Get all packages
- `GET /api/packages/:id` - Get single package

### Contact
- `POST /api/contact` - Submit contact form

### Admin Routes (Protected)
- `GET /api/admin/contacts` - View all contact messages
- `GET /api/admin/bookings` - View all bookings
- `POST /api/admin/services` - Add new service
- `PUT /api/admin/services/:id` - Update service
- `DELETE /api/admin/services/:id` - Delete service
- `POST /api/admin/packages` - Add new package
- `PUT /api/admin/packages/:id` - Update package
- `DELETE /api/admin/packages/:id` - Delete package

---

## 7. Technology Stack Summary

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios/Fetch** - API calls
- **Context API** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM (Object Document Mapper)
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT authentication
- **express-validator** - Input validation

### Security
- **JWT** - Token-based authentication
- **bcrypt** - Password encryption
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **dotenv** - Environment variables

---

## 8. Deployment Considerations

### Frontend Deployment
- Build React app: `npm run build`
- Deploy to: Vercel, Netlify, or AWS S3
- Environment variables for API URL

### Backend Deployment
- Deploy to: Heroku, AWS EC2, or DigitalOcean
- MongoDB Atlas for cloud database
- Set environment variables
- Enable CORS for frontend domain

### Security Checklist
- ✅ Use HTTPS in production
- ✅ Store secrets in environment variables
- ✅ Implement rate limiting
- ✅ Validate all inputs
- ✅ Sanitize user data
- ✅ Use prepared statements (if using SQL)
- ✅ Regular security updates

---

## Conclusion

This full-stack event management application demonstrates:
- **Secure authentication** with password encryption and JWT
- **RESTful API design** with proper separation of concerns
- **Scalable database structure** with MongoDB
- **Professional frontend** with React and modern UI
- **Admin capabilities** for managing events, services, and contacts
- **Performance optimizations** with pagination and indexing
- **Security best practices** throughout the application

The architecture supports future enhancements like real-time notifications, payment integration, and advanced analytics.



