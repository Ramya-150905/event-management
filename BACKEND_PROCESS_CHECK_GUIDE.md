# How to Check Backend Process - Complete Guide

## 1. Check if Backend Server is Running

### Method 1: Check Running Processes (Windows)

#### Using PowerShell:
```powershell
# Check if Node.js process is running
Get-Process node -ErrorAction SilentlyContinue

# Check specific port (e.g., port 5000)
netstat -ano | findstr :5000

# Check all listening ports
netstat -ano | findstr LISTENING
```

#### Using Command Prompt:
```cmd
# Check Node.js processes
tasklist | findstr node

# Check port usage
netstat -ano | findstr :5000
```

### Method 2: Check via Browser/API Testing

#### Test Backend Health Endpoint:
```javascript
fetch('http://localhost:5000/api/health')
  .then(res => res.json())
  .then(data => console.log('Backend is running:', data))
  .catch(err => console.error('Backend is not running:', err));
```

#### Test in Browser:
- Open: `http://localhost:5000/api/health`
- If you see JSON response → Backend is running
- If connection refused → Backend is not running

---

## 2. Test Backend API Endpoints

### Method 1: Using Browser Developer Tools

#### Step 1: Open Browser Console
- Press `F12` or `Right-click → Inspect → Console`

#### Step 2: Test API Endpoint
```javascript

fetch('http://localhost:5000/api/services')
  .then(response => response.json())
  .then(data => {
    console.log('Success:', data);
  })
  .catch(error => {
    console.error('Error:', error);
  });

fetch('http://localhost:5000/api/auth/signup', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Test User',
    email: 'test@example.com',
    password: 'test1234'
  })
})
  .then(response => response.json())
  .then(data => console.log('Signup Response:', data))
  .catch(error => console.error('Error:', error));
```

### Method 2: Using Postman

#### Install Postman:
1. Download from: https://www.postman.com/downloads/
2. Install and open Postman

#### Test Endpoints:
1. **Create New Request**
   - Click "New" → "HTTP Request"
   - Enter URL: `http://localhost:5000/api/services`
   - Select method: `GET`
   - Click "Send"

2. **Test POST Request (Signup)**
   - Method: `POST`
   - URL: `http://localhost:5000/api/auth/signup`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
   ```json
   {
     "name": "Test User",
     "email": "test@example.com",
     "password": "test1234"
   }
   ```
   - Click "Send"

3. **View Response**
   - Check Status Code (200 = success, 400/500 = error)
   - View Response Body
   - Check Response Time

### Method 3: Using curl (Command Line)

#### Windows PowerShell:
```powershell
# Test GET request
Invoke-WebRequest -Uri "http://localhost:5000/api/services" -Method GET

# Test POST request
Invoke-WebRequest -Uri "http://localhost:5000/api/auth/signup" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body '{"name":"Test User","email":"test@example.com","password":"test1234"}'
```

#### Using curl (if installed):
```bash
# GET request
curl http://localhost:5000/api/services

# POST request
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test1234"}'
```

---

## 3. Monitor Backend Logs

### If Backend is Running in Terminal:

#### Check Terminal Output:
- Look for:
  - `Server running on port 5000`
  - `Connected to MongoDB`
  - Request logs: `GET /api/services 200`
  - Error messages

#### Common Log Messages:
```
✅ Server running on http://localhost:5000
✅ MongoDB connected successfully
✅ GET /api/services 200 15ms
❌ Error: Cannot find module 'express'
❌ Port 5000 is already in use
```

### Check Backend Logs File (if configured):

```javascript
// If using winston or morgan for logging
// Check logs folder or console output
```

---

## 4. Quick Backend Health Check Script

### Create a Test File: `test-backend.js`

```javascript
// test-backend.js
const endpoints = [
  'http://localhost:5000/api/health',
  'http://localhost:5000/api/services',
  'http://localhost:5000/api/packages'
];

async function checkBackend() {
  console.log('Checking backend endpoints...\n');
  
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint);
      const data = await response.json();
      console.log(`✅ ${endpoint} - Status: ${response.status}`);
      console.log(`   Response:`, data);
    } catch (error) {
      console.log(`❌ ${endpoint} - Error: ${error.message}`);
    }
    console.log('');
  }
}

checkBackend();
```

### Run the Test:
```bash
node test-backend.js
```

---

## 5. Common Backend Issues & Solutions

### Issue 1: "Cannot GET /api/services"
**Problem**: Backend route not defined or server not running
**Solution**:
```javascript
// Check if route exists in backend
// Example: routes/serviceRoutes.js
router.get('/services', async (req, res) => {
  res.json({ success: true, data: [] });
});
```

### Issue 2: "Port 5000 is already in use"
**Problem**: Another process is using port 5000
**Solution**:
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or change port in backend
const PORT = process.env.PORT || 3000;
```

### Issue 3: "CORS Error"
**Problem**: Backend not allowing frontend origin
**Solution**:
```javascript
// Install cors: npm install cors
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173', // Frontend URL
  credentials: true
}));
```

### Issue 4: "MongoDB Connection Error"
**Problem**: Database not connected
**Solution**:
```javascript
// Check MongoDB connection string
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/eventmanagement')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Error:', err));
```

---

## 6. Setup Simple Backend for Testing

### Quick Backend Setup:

#### Step 1: Create Backend Folder
```bash
mkdir backend
cd backend
npm init -y
```

#### Step 2: Install Dependencies
```bash
npm install express mongoose cors dotenv bcrypt jsonwebtoken
npm install -D nodemon
```

#### Step 3: Create `server.js`
```javascript
// backend/server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Backend is running',
    timestamp: new Date().toISOString()
  });
});

// Test endpoint
app.get('/api/services', (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 1, title: 'Corporate Events', description: 'Business events' },
      { id: 2, title: 'Weddings', description: 'Wedding planning' }
    ]
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`✅ Health check: http://localhost:${PORT}/api/health`);
});
```

#### Step 4: Update `package.json`
```json
{
  "scripts": {
    "dev": "nodemon server.js",
    "start": "node server.js"
  }
}
```

#### Step 5: Run Backend
```bash
npm run dev
```

#### Step 6: Test Backend
- Open browser: `http://localhost:5000/api/health`
- Should see: `{"success":true,"message":"Backend is running",...}`

---

## 7. Check Backend Process Status (Advanced)

### Using Process Monitor:

#### Check Node.js Processes:
```powershell
# List all Node.js processes
Get-Process node | Format-Table Id, ProcessName, StartTime, CPU

# Check specific port
$port = 5000
$process = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
if ($process) {
    $pid = $process.OwningProcess
    Get-Process -Id $pid | Format-Table Id, ProcessName, Path
} else {
    Write-Host "No process using port $port"
}
```

### Check Backend Logs in Real-time:

#### If using PM2 (Process Manager):
```bash
# Install PM2
npm install -g pm2

# Start backend
pm2 start server.js

# Check status
pm2 status

# View logs
pm2 logs

# Monitor
pm2 monit
```

---

## 8. Frontend-Backend Connection Test

### Test from React Frontend:

#### Create Test Component:
```javascript
// src/components/BackendTest.jsx
import { useState, useEffect } from 'react';

function BackendTest() {
  const [status, setStatus] = useState('Checking...');
  const [data, setData] = useState(null);

  useEffect(() => {
    // Test backend connection
    fetch('http://localhost:5000/api/health')
      .then(res => res.json())
      .then(data => {
        setStatus('✅ Backend Connected');
        setData(data);
      })
      .catch(err => {
        setStatus('❌ Backend Not Connected');
        console.error('Error:', err);
      });
  }, []);

  return (
    <div className="p-4 border rounded">
      <h3>Backend Status: {status}</h3>
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}

export default BackendTest;
```

---

## 9. Quick Checklist

### ✅ Backend Running Checklist:

- [ ] Backend server started (`npm run dev` or `node server.js`)
- [ ] Server shows: "Server running on port 5000"
- [ ] Can access: `http://localhost:5000/api/health`
- [ ] MongoDB connected (if using database)
- [ ] CORS configured for frontend URL
- [ ] API endpoints responding with correct status codes
- [ ] No errors in terminal/console
- [ ] Frontend can fetch data from backend

---

## 10. Useful Commands Summary

```powershell
# Check if Node.js is running
Get-Process node

# Check port usage
netstat -ano | findstr :5000

# Kill process on port 5000
# First find PID: netstat -ano | findstr :5000
# Then: taskkill /PID <PID> /F

# Test API in browser
# Open: http://localhost:5000/api/health

# Test API in PowerShell
Invoke-WebRequest -Uri "http://localhost:5000/api/health"
```

---

## Next Steps

1. **If backend is not set up**: Follow Section 6 to create a simple backend
2. **If backend is running but not responding**: Check CORS, port, and routes
3. **If getting errors**: Check Section 5 for common issues
4. **For production**: Use PM2 or similar process manager

---

## Need Help?

- Check backend terminal for error messages
- Verify all dependencies are installed: `npm install`
- Ensure MongoDB is running (if using database)
- Check firewall settings
- Verify environment variables are set correctly



