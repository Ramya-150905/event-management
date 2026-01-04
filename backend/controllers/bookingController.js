import Booking from '../models/Booking.js';
import Event from '../models/Event.js';

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
export const createBooking = async (req, res, next) => {
  try {
    const { eventId, numberOfTickets } = req.body;

    // Validation
    if (!eventId || !numberOfTickets) {
      return res.status(400).json({
        success: false,
        message: 'Please provide eventId and numberOfTickets',
      });
    }

    if (numberOfTickets < 1) {
      return res.status(400).json({
        success: false,
        message: 'Number of tickets must be at least 1',
      });
    }

    // Find event
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found',
      });
    }

    // Check if enough seats available
    if (event.availableSeats < numberOfTickets) {
      return res.status(400).json({
        success: false,
        message: `Only ${event.availableSeats} seats available`,
      });
    }

    // Calculate total amount
    const totalAmount = event.price * numberOfTickets;

    // Create booking
    const booking = await Booking.create({
      user: req.user.id,
      event: eventId,
      numberOfTickets,
      totalAmount,
    });

    // Reduce available seats
    event.availableSeats -= numberOfTickets;
    await event.save();

    // Populate booking details
    const populatedBooking = await Booking.findById(booking._id)
      .populate('user', 'name email')
      .populate('event', 'title date time location price');

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: populatedBooking,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Event not found',
      });
    }
    next(error);
  }
};

// @desc    Get bookings by user ID
// @route   GET /api/bookings/user/:userId
// @access  Private (User can only see their own bookings, Admin can see all)
export const getBookingsByUser = async (req, res, next) => {
  try {
    const { userId } = req.params;

    // Check if user is viewing their own bookings or is admin
    if (userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view these bookings',
      });
    }

    const bookings = await Booking.find({ user: userId })
      .populate('event', 'title date time location price image')
      .populate('user', 'name email')
      .sort({ bookingDate: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Invalid user ID',
      });
    }
    next(error);
  }
};

// @desc    Get bookings by event ID
// @route   GET /api/bookings/event/:eventId
// @access  Private (Admin/Organizer)
export const getBookingsByEvent = async (req, res, next) => {
  try {
    const { eventId } = req.params;

    // Check if user is admin or organizer
    if (req.user.role !== 'admin' && req.user.role !== 'organizer') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized. Admin or Organizer access required.',
      });
    }

    // If organizer, check if they created the event
    if (req.user.role === 'organizer') {
      const event = await Event.findById(eventId);
      if (!event || event.createdBy.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to view bookings for this event',
        });
      }
    }

    const bookings = await Booking.find({ event: eventId })
      .populate('user', 'name email')
      .populate('event', 'title date time location')
      .sort({ bookingDate: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Event not found',
      });
    }
    next(error);
  }
};


