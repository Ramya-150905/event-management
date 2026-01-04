import mongoose from 'mongoose';

const packageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Package name is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Package price is required'],
      min: [0, 'Price cannot be negative'],
    },
    description: {
      type: String,
      required: [true, 'Package description is required'],
      trim: true,
    },
    features: {
      type: [String],
      required: [true, 'Package features are required'],
    },
    duration: {
      type: String,
      default: 'Full Day',
    },
    image: {
      type: String,
      required: [true, 'Package image is required'],
    },
    category: {
      type: String,
      enum: ['corporate', 'wedding', 'birthday', 'family', 'other'],
      default: 'other',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Package = mongoose.model('Package', packageSchema);

export default Package;




