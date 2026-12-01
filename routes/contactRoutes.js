const express = require('express');
const { submitContact, getContacts } = require('../controllers/contactController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const { contactLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router
  .route('/')
  .post(contactLimiter, submitContact)
  .get(protect, requireAdmin, getContacts);

module.exports = router;

