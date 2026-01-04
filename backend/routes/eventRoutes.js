import express from 'express';
import {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from '../controllers/eventController.js';
import { protect } from '../middleware/auth.js';
import { adminOrOrganizer } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getEvents);
router.get('/:id', getEventById);

// Protected routes (Admin/Organizer only)
router.post('/', protect, adminOrOrganizer, createEvent);
router.put('/:id', protect, adminOrOrganizer, updateEvent);
router.delete('/:id', protect, adminOrOrganizer, deleteEvent);

export default router;


