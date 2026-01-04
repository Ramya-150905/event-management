import express from 'express';
import {
  createBooking,
  getBookingsByUser,
  getBookingsByEvent,
} from '../controllers/bookingController.js';
import { protect } from '../middleware/auth.js';
import { adminOrOrganizer } from '../middleware/auth.js';

const router = express.Router();

// All booking routes require authentication
router.post('/', protect, createBooking);
router.get('/user/:userId', protect, getBookingsByUser);
router.get('/event/:eventId', protect, adminOrOrganizer, getBookingsByEvent);

export default router;


