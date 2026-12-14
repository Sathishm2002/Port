const express = require('express');
const {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
} = require('../controllers/experienceController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router
  .route('/')
  .get(getExperiences)
  .post(protect, requireAdmin, createExperience);

router
  .route('/:id')
  .put(protect, requireAdmin, updateExperience)
  .delete(protect, requireAdmin, deleteExperience);

module.exports = router;

