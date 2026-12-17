const asyncHandler = require('../../shared/utils/asyncHandler');
const ApiError = require('../../shared/utils/ApiError');
const { uploadBuffer, deleteObject } = require('../../shared/utils/storage');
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

  const { key, url } = await uploadBuffer({
    buffer: req.file.buffer,
    contentType: 'application/pdf',
    folder: 'resume',
  });

  const { profile, previousPublicId } = await service.setResume({
    resumeUrl: url,
    resumePublicId: key,
  });

  if (previousPublicId) deleteObject(previousPublicId);

  res.json({ success: true, data: profile });
});

module.exports = { getProfile, upsertProfile, uploadResume };
