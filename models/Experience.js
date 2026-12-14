const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
      maxlength: [120, 'Role cannot exceed 120 characters'],
    },
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
      maxlength: [120, 'Company cannot exceed 120 characters'],
    },
    location: {
      type: String,
      trim: true,
      default: 'Chennai, India',
    },
    period: {
      type: String,
      required: [true, 'Period is required'],
      trim: true,
    },
    current: {
      type: Boolean,
      default: false,
    },
    summary: {
      type: String,
      required: [true, 'Summary is required'],
      trim: true,
      maxlength: [1500, 'Summary cannot exceed 1500 characters'],
    },
    highlights: {
      type: [String],
      default: [],
    },
    stack: {
      type: [String],
      default: [],
    },
    accent: {
      type: String,
      trim: true,
      default: 'var(--lavender)',
    },
    accentRgb: {
      type: String,
      trim: true,
      default: '197,184,240',
    },
    order: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

experienceSchema.index({ current: -1, order: 1 });

module.exports = mongoose.model('Experience', experienceSchema);

