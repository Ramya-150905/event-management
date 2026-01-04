import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Service description is required'],
      trim: true,
    },
    image: {
      type: String,
      required: [true, 'Service image is required'],
    },
    features: {
      type: [String],
      default: [],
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

const Service = mongoose.model('Service', serviceSchema);

export default Service;

