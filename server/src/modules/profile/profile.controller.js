const asyncHandler = require('../../shared/utils/asyncHandler');
const ApiError = require('../../shared/utils/ApiError');
const { uploadBufferToCloudinary, cloudinary } = require('../../shared/utils/uploadToCloudinary');
const service = require('./profile.service');

const getProfile = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await service.get() });
});

const upsertProfile = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await service.upsert(req.body) });
});

const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, 'لم يتم إرفاق أي ملف');

  const header = req.file.buffer.slice(0, 4).toString('ascii');
  if (header !== '%PDF') {
    throw new ApiError(
      400,
      `الملف المستلم بالسيرفر غير صالح كـ PDF (أول 4 بايت: "${header}", الحجم: ${req.file.buffer.length} بايت) — المشكلة عند الرفع من المتصفح، مو بالتخزين.`
    );
  }

  const result = await uploadBufferToCloudinary(req.file.buffer, {
    resource_type: 'image',
    format: 'pdf',
    folder: 'portfolio/resume',
    public_id: `resume-${Date.now()}`,
  });

  const { profile, previousPublicId } = await service.setResume({
    resumeUrl: result.secure_url,
    resumePublicId: result.public_id,
  });

  if (previousPublicId) {
    cloudinary.uploader.destroy(previousPublicId, { resource_type: 'image' }).catch(() => {});
  }

  res.json({ success: true, data: profile });
});

module.exports = { getProfile, upsertProfile, uploadResume };
