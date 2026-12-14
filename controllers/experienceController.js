const Experience = require('../models/Experience');

const EXPERIENCE_FIELDS = [
  'role',
  'company',
  'location',
  'period',
  'current',
  'summary',
  'highlights',
  'stack',
  'accent',
  'accentRgb',
  'order',
];

const pickExperienceFields = (body) => {
  const payload = {};
  for (const key of EXPERIENCE_FIELDS) {
    if (body[key] !== undefined) {
      payload[key] = body[key];
    }
  }
  return payload;
};

/**
 * GET /api/experience
 * Public endpoint returning all work experiences sorted by current, order, and newest first.
 */
const getExperiences = async (req, res, next) => {
  try {
    const experiences = await Experience.find().sort({
      current: -1,
      order: 1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: experiences.length,
      data: experiences,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/experience
 * Admin-only endpoint to create a new experience entry.
 */
const createExperience = async (req, res, next) => {
  try {
    const experience = await Experience.create(pickExperienceFields(req.body));
    res.status(201).json({
      success: true,
      data: experience,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/experience/:id
 * Admin-only endpoint to update an existing experience entry.
 */
const updateExperience = async (req, res, next) => {
  try {
    const experience = await Experience.findByIdAndUpdate(
      req.params.id,
      pickExperienceFields(req.body),
      { new: true, runValidators: true }
    );

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found',
      });
    }

    res.status(200).json({
      success: true,
      data: experience,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/experience/:id
 * Admin-only endpoint to delete an experience entry.
 */
const deleteExperience = async (req, res, next) => {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Experience deleted',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
};

