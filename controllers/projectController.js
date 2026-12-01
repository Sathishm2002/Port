const Project = require('../models/Project');

const PROJECT_FIELDS = [
  'title',
  'desc',
  'tags',
  'cat',
  'colorBg',
  'link',
  'githubUrl',
  'year',
  'featured',
  'order',
];

const pickProjectFields = (body) => {
  const payload = {};
  for (const key of PROJECT_FIELDS) {
    if (body[key] !== undefined) {
      payload[key] = body[key];
    }
  }
  return payload;
};

/**
 * GET /api/projects
 * Public endpoint returning portfolio projects, optionally filtered by ?cat=
 */
const getProjects = async (req, res, next) => {
  try {
    const { cat } = req.query;
    const filter = {};

    if (cat && cat !== 'All') {
      filter.cat = cat;
    }

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/projects
 * Admin-only endpoint to create a new project.
 */
const createProject = async (req, res, next) => {
  try {
    const project = await Project.create(pickProjectFields(req.body));
    res.status(201).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/projects/:id
 * Admin-only endpoint to update an existing project.
 */
const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      pickProjectFields(req.body),
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/projects/:id
 * Admin-only endpoint to delete a project.
 */
const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
};

