import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';

const BUCKET = 'uploads';

export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];
export const VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime'];
export const DOCUMENT_TYPES = ['application/pdf'];

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50MB
export const MAX_DOCUMENT_BYTES = 20 * 1024 * 1024; // 20MB

export class UploadError extends Error {
  constructor(message: string, public readonly status = 400) {
    super(message);
    this.name = 'UploadError';
  }
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not configured.`);
  return value;
}

let cachedClient: S3Client | null = null;

function getS3Client(): S3Client {
  if (cachedClient) return cachedClient;

  const projectRef = requireEnv('SUPABASE_PROJECT_REF');
  cachedClient = new S3Client({
    region: 'auto',
    endpoint: `https://${projectRef}.supabase.co/storage/v1/s3`,
    credentials: {
      accessKeyId: requireEnv('ACCESS_KEY_ID'),
      secretAccessKey: requireEnv('SECRET_ACCESS_KEY'),
    },
    forcePathStyle: true,
  });
  return cachedClient;
}

export function getPublicUrl(key: string): string {
  const projectRef = requireEnv('SUPABASE_PROJECT_REF');
  return `https://${projectRef}.supabase.co/storage/v1/object/public/${BUCKET}/${key}`;
}

/** يستخرج مفتاح الملف من رابط التخزين العام، أو null إذا لم يكن الرابط من تخزيننا. */
export function getKeyFromPublicUrl(url: string): string | null {
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const index = url.indexOf(marker);
  return index === -1 ? null : url.slice(index + marker.length);
}

interface UploadOptions {
  folder: string;
  suffix?: string;
  maxBytes?: number;
  allowedTypes?: string[];
}

/**
 * يرفع ملفًا إلى Supabase Storage ويعيد رابطه العام.
 * يرمي UploadError (400 افتراضيًا) عند مدخل غير صالح.
 */
export async function uploadFile(file: File, options: UploadOptions): Promise<string> {
  const {
    folder,
    suffix = '',
    maxBytes = MAX_IMAGE_BYTES,
    allowedTypes = IMAGE_TYPES,
  } = options;

  if (!file || !file.name) throw new UploadError('No file provided');
  if (file.size > maxBytes) throw new UploadError('File is too large');
  if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
    throw new UploadError('File type is not allowed');
  }

  const extension = (file.name.split('.').pop() ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const key = `${folder}/${uuidv4()}${suffix}${extension ? `.${extension}` : ''}`;

  const buffer = Buffer.from(await file.arrayBuffer());
  await getS3Client().send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: buffer,
      ContentType: file.type,
    })
  );

  return getPublicUrl(key);
}

export async function deleteFile(key: string): Promise<void> {
  await getS3Client().send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
}
