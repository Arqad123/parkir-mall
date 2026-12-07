const { S3Client, PutObjectCommand, ListObjectsV2Command, GetObjectCommand } = require('@aws-sdk/client-s3');

const s3 = new S3Client({
  endpoint: process.env.AWS_ENDPOINT,
  region: process.env.AWS_DEFAULT_REGION || 'us-east-1',
  forcePathStyle: process.env.AWS_USE_PATH_STYLE_ENDPOINT === 'true',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});
const BUCKET = process.env.AWS_BUCKET;

async function simpan(key, body, type) {
  await s3.send(new PutObjectCommand({ Bucket: BUCKET, Key: key, Body: body, ContentType: type }));
}
async function daftar(prefix) {
  const r = await s3.send(new ListObjectsV2Command({ Bucket: BUCKET, Prefix: prefix }));
  return (r.Contents || []).sort((a, b) => b.LastModified - a.LastModified);
}
async function ambil(key) {
  return s3.send(new GetObjectCommand({ Bucket: BUCKET, Key: key }));
}
module.exports = { simpan, daftar, ambil, BUCKET };
