const asyncHandler = require('../../shared/utils/asyncHandler');
const ApiError = require('../../shared/utils/ApiError');
const { uploadBuffer } = require('../../shared/utils/storage');

const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'لم يتم إرفاق أي صورة');
  }

  const { key, url } = await uploadBuffer({
    buffer: req.file.buffer,
    contentType: req.file.mimetype,
    folder: 'images',
  });

  res.json({ success: true, data: { url, publicId: key } });
});

module.exports = { uploadImage };
