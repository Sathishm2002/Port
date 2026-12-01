const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    desc: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    tags: {
      type: [String],
      default: [],
    },
    cat: {
      type: String,
      required: [true, 'Project category is required'],
      enum: {
        values: ['Full-Stack', 'Frontend', 'Component'],
        message: 'Category must be Full-Stack, Frontend, or Component',
      },
    },
    colorBg: {
      type: String,
      trim: true,
      default: '#1e293b',
    },
    link: {
      type: String,
      trim: true,
      default: '',
    },
    githubUrl: {
      type: String,
      trim: true,
      default: '',
    },
    year: {
      type: String,
      trim: true,
      default: () => String(new Date().getFullYear()),
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.index({ cat: 1, order: 1 });

module.exports = mongoose.model('Project', projectSchema);

