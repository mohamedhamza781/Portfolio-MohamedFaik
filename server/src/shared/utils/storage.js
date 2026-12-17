const crypto = require('crypto');
const { PutObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3');
const ApiError = require('./ApiError');
const { isConfigured, missing, getClient, publicUrl, bucket } = require('../config/storage');

const EXTENSIONS = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
  'application/pdf': 'pdf',
};

const ensureConfigured = () => {
  if (!isConfigured()) {
    throw new ApiError(503, `تخزين الملفات (Cloudflare R2) غير مُعدّ — المتغيرات الناقصة: ${missing().join(', ')}`);
  }
};

const uploadBuffer = async ({ buffer, contentType, folder }) => {
  ensureConfigured();
  const ext = EXTENSIONS[contentType];
  if (!ext) throw new ApiError(400, 'نوع الملف غير مدعوم');

  const key = `${folder}/${Date.now()}-${crypto.randomBytes(6).toString('hex')}.${ext}`;
  await getClient().send(
    new PutObjectCommand({
      Bucket: bucket(),
      Key: key,
      Body: buffer,
      ContentType: contentType,
      CacheControl: 'public, max-age=31536000, immutable',
    })
  );
  return { key, url: publicUrl(key) };
};

const deleteObject = async (key) => {
  if (!key || !isConfigured()) return;
  try {
    await getClient().send(new DeleteObjectCommand({ Bucket: bucket(), Key: key }));
  } catch (err) {
    console.error('R2 delete failed:', err.message);
  }
};

module.exports = { uploadBuffer, deleteObject };
