const multer = require('multer');
const ApiError = require('../utils/ApiError');

const memoryStorage = multer.memoryStorage();

const resumeFileFilter = (req, file, cb) => {
  if (file.mimetype !== 'application/pdf') {
    return cb(new ApiError(400, 'الملف يجب أن يكون بصيغة PDF'));
  }
  cb(null, true);
};

const uploadResume = multer({
  storage: memoryStorage,
  fileFilter: resumeFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

const imageFileFilter = (req, file, cb) => {
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'].includes(file.mimetype)) {
    return cb(new ApiError(400, 'الملف يجب أن يكون صورة (JPG, PNG, WEBP, GIF, AVIF)'));
  }
  cb(null, true);
};

const uploadImage = multer({
  storage: memoryStorage,
  fileFilter: imageFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

module.exports = { uploadResume, uploadImage };
