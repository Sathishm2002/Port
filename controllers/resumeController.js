const fs = require('fs');
const path = require('path');

const RESUME_FILENAME = 'Sathish_M_Resume.pdf';
const RESUME_PATH = path.join(__dirname, '..', 'public', RESUME_FILENAME);

/**
 * GET /api/resume
 * Serve Sathish_M_Resume.pdf with attachment download headers.
 */
const downloadResume = (req, res, next) => {
  try {
    if (!fs.existsSync(RESUME_PATH)) {
      return res.status(404).json({
        success: false,
        message: `Resume file (${RESUME_FILENAME}) not found on server`,
      });
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${RESUME_FILENAME}"`
    );

    res.sendFile(RESUME_PATH);
  } catch (error) {
    next(error);
  }
};

module.exports = { downloadResume };

