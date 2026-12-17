const { S3Client } = require('@aws-sdk/client-s3');

const ALIASES = {
  R2_ACCOUNT_ID: ['R2_ACCOUNT_ID', 'CLOUDFLARE_R2_ACCOUNT_ID', 'CLOUDFLARE_ACCOUNT_ID'],
  R2_ACCESS_KEY_ID: ['R2_ACCESS_KEY_ID', 'CLOUDFLARE_R2_ACCESS_KEY_ID'],
  R2_SECRET_ACCESS_KEY: ['R2_SECRET_ACCESS_KEY', 'CLOUDFLARE_R2_SECRET_ACCESS_KEY'],
  R2_BUCKET: ['R2_BUCKET', 'R2_BUCKET_NAME', 'CLOUDFLARE_R2_BUCKET', 'CLOUDFLARE_R2_BUCKET_NAME'],
  R2_PUBLIC_URL: ['R2_PUBLIC_URL', 'CLOUDFLARE_R2_PUBLIC_URL'],
};

const read = (key) => {
  for (const name of ALIASES[key]) {
    const value = (process.env[name] || '').trim();
    if (value) return value;
  }
  return '';
};

const missing = () => Object.keys(ALIASES).filter((key) => !read(key));

const isConfigured = () => missing().length === 0;

let client = null;
const getClient = () => {
  if (!client) {
    const endpoint = (process.env.R2_ENDPOINT || '').trim();
    client = new S3Client({
      region: 'auto',
      endpoint: endpoint || `https://${read('R2_ACCOUNT_ID')}.r2.cloudflarestorage.com`,
      forcePathStyle: Boolean(endpoint),
      credentials: {
        accessKeyId: read('R2_ACCESS_KEY_ID'),
        secretAccessKey: read('R2_SECRET_ACCESS_KEY'),
      },
    });
  }
  return client;
};

const publicUrl = (key) => `${read('R2_PUBLIC_URL').replace(/\/+$/, '')}/${key}`;

module.exports = { isConfigured, missing, getClient, publicUrl, bucket: () => read('R2_BUCKET') };
