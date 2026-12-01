const express = require('express');
const {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router
  .route('/')
  .get(getProjects)
  .post(protect, requireAdmin, createProject);

router
  .route('/:id')
  .put(protect, requireAdmin, updateProject)
  .delete(protect, requireAdmin, deleteProject);

module.exports = router;

