import Package from '../models/Package.js';
import { asyncHandler } from '../middleware/errorHandler.js';

// @desc    Create new package
// @route   POST /api/packages
// @access  Private/Admin
export const createPackage = asyncHandler(async (req, res) => {
  const { name, price, description, features, duration, image, category } =
    req.body;

  const packageData = await Package.create({
    name,
    price,
    description,
    features,
    duration: duration || 'Full Day',
    image,
    category: category || 'other',
  });

  res.status(201).json({
    success: true,
    message: 'Package created successfully',
    data: packageData,
  });
});

// @desc    Get all packages
// @route   GET /api/packages
// @access  Public
export const getPackages = asyncHandler(async (req, res) => {
  const packages = await Package.find({ isActive: true }).sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    count: packages.length,
    data: packages,
  });
});

// @desc    Get single package
// @route   GET /api/packages/:id
// @access  Public
export const getPackage = asyncHandler(async (req, res) => {
  const packageData = await Package.findById(req.params.id);

  if (!packageData) {
    return res.status(404).json({
      success: false,
      message: 'Package not found',
    });
  }

  res.status(200).json({
    success: true,
    data: packageData,
  });
});

// @desc    Update package
// @route   PUT /api/packages/:id
// @access  Private/Admin
export const updatePackage = asyncHandler(async (req, res) => {
  let packageData = await Package.findById(req.params.id);

  if (!packageData) {
    return res.status(404).json({
      success: false,
      message: 'Package not found',
    });
  }

  packageData = await Package.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Package updated successfully',
    data: packageData,
  });
});

// @desc    Delete package
// @route   DELETE /api/packages/:id
// @access  Private/Admin
export const deletePackage = asyncHandler(async (req, res) => {
  const packageData = await Package.findById(req.params.id);

  if (!packageData) {
    return res.status(404).json({
      success: false,
      message: 'Package not found',
    });
  }

  await Package.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Package deleted successfully',
  });
});




