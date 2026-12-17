const { S3Client } = require('@aws-sdk/client-s3');

const required = ['R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET', 'R2_PUBLIC_URL'];

const missing = () => required.filter((k) => !(process.env[k] || '').trim());

const isConfigured = () => missing().length === 0;

let client = null;
const getClient = () => {
  if (!client) {
    client = new S3Client({
      region: 'auto',
      endpoint: process.env.R2_ENDPOINT || `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      forcePathStyle: Boolean(process.env.R2_ENDPOINT),
      credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID,
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
      },
    });
  }
  return client;
};

const publicUrl = (key) => `${process.env.R2_PUBLIC_URL.replace(/\/+$/, '')}/${key}`;

module.exports = { isConfigured, missing, getClient, publicUrl, bucket: () => process.env.R2_BUCKET };
