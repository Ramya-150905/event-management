import Contact from '../models/Contact.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// @desc    Create new contact
// @route   POST /api/contact
// @access  Public
export const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone, eventType, eventDate, message } = req.body;

  const contact = await Contact.create({
    name,
    email,
    phone,
    eventType,
    eventDate,
    message,
  });

  res.status(201).json({
    success: true,
    message: 'Contact form submitted successfully',
    data: contact,
  });
});

// @desc    Get all contacts
// @route   GET /api/contact
// @access  Private/Admin
export const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: contacts.length,
    data: contacts,
  });
});

// @desc    Get single contact
// @route   GET /api/contact/:id
// @access  Private/Admin
export const getContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    return res.status(404).json({
      success: false,
      message: 'Contact not found',
    });
  }

  res.status(200).json({
    success: true,
    data: contact,
  });
});

// @desc    Update contact status
// @route   PUT /api/contact/:id
// @access  Private/Admin
export const updateContact = asyncHandler(async (req, res) => {
  let contact = await Contact.findById(req.params.id);

  if (!contact) {
    return res.status(404).json({
      success: false,
      message: 'Contact not found',
    });
  }

  contact = await Contact.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Contact updated successfully',
    data: contact,
  });
});

// @desc    Delete contact
// @route   DELETE /api/contact/:id
// @access  Private/Admin
export const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    return res.status(404).json({
      success: false,
      message: 'Contact not found',
    });
  }

  await Contact.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Contact deleted successfully',
  });
});




