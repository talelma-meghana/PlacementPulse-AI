const multer = require('multer');
const ApiError = require('../utils/api-error');

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['application/pdf', 'image/jpeg', 'image/png'];
    if (!allowed.includes(file.mimetype)) {
      cb(new ApiError(400, 'Only PDF, JPG, and PNG uploads are allowed'));
      return;
    }
    cb(null, true);
  },
});

module.exports = { upload };
