# How to Run the Backend Server

## Quick Steps

### Step 1: Navigate to Backend Folder
```bash
cd backend
```

### Step 2: Install Dependencies (First Time Only)
```bash
npm install
```

### Step 3: Make Sure .env File Exists
The `.env` file should contain:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/event-management
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

### Step 4: Start MongoDB
- Open MongoDB Compass
- Connect to: `mongodb://localhost:27017`
- Or use MongoDB Atlas (cloud)

### Step 5: Run the Server

**Development Mode (with auto-restart):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

### Step 6: Test the Server
Open browser: `http://localhost:5000/api/health`

You should see:
```json
{
  "success": true,
  "message": "Backend server is running",
  "timestamp": "..."
}
```

## Troubleshooting

### Port Already in Use
- Change `PORT` in `.env` file
- Or stop the process using port 5000

### MongoDB Connection Error
- Make sure MongoDB is running
- Check `MONGO_URI` in `.env` file
- Verify MongoDB Compass connection

### Module Not Found
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then run `npm install`

## Server Commands

- **Start**: `npm run dev` (development) or `npm start` (production)
- **Stop**: Press `Ctrl + C` in terminal

