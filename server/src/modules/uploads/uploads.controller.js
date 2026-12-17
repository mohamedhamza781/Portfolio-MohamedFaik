const asyncHandler = require('../../shared/utils/asyncHandler');
const ApiError = require('../../shared/utils/ApiError');
const { uploadBufferToCloudinary } = require('../../shared/utils/uploadToCloudinary');

const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'لم يتم إرفاق أي صورة');
  }

  const result = await uploadBufferToCloudinary(req.file.buffer, {
    resource_type: 'image',
    folder: 'portfolio/images',
  });

  res.json({ success: true, data: { url: result.secure_url, publicId: result.public_id } });
});

module.exports = { uploadImage };
