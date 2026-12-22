/**
 * ترحيل المستندات المخزنة محليًا في public/uploads إلى Supabase Storage.
 *
 * الاستخدام:
 *   node scripts/migrate-uploads.js --dry-run   # عرض ما سيتم دون تعديل
 *   node scripts/migrate-uploads.js             # تنفيذ الترحيل
 */
require('dotenv').config();

const { PrismaClient } = require('@prisma/client');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { readFile } = require('fs/promises');
const { existsSync } = require('fs');
const { join, extname } = require('path');
const { v4: uuidv4 } = require('uuid');

const prisma = new PrismaClient();

function requireEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not configured.`);
  return value;
}

const s3 = new S3Client({
  region: 'auto',
  endpoint: `https://${requireEnv('SUPABASE_PROJECT_REF')}.supabase.co/storage/v1/s3`,
  credentials: {
    accessKeyId: requireEnv('ACCESS_KEY_ID'),
    secretAccessKey: requireEnv('SECRET_ACCESS_KEY'),
  },
  forcePathStyle: true,
});

const CONTENT_TYPES = {
  '.pdf': 'application/pdf',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};

async function main() {
  const dryRun = process.argv.includes('--dry-run');

  const documents = await prisma.pageDocument.findMany({
    where: { url: { startsWith: '/uploads/' } },
  });

  console.log(`وجد ${documents.length} مستندًا مخزّنًا محليًا.${dryRun ? ' (وضع المعاينة)' : ''}`);

  let migrated = 0;
  let skipped = 0;

  for (const doc of documents) {
    const filename = doc.url.replace(/^\/uploads\//, '');
    const filePath = join(process.cwd(), 'public', 'uploads', filename);

    if (!existsSync(filePath)) {
      console.warn(`تخطي المستند ${doc.id}: الملف ${filename} غير موجود.`);
      skipped += 1;
      continue;
    }

    const extension = extname(filename).toLowerCase();
    const key = `page-documents/${uuidv4()}${extension}`;

    if (dryRun) {
      console.log(`[معاينة] سيُرحّل المستند ${doc.id} (${filename}) إلى ${key}`);
      continue;
    }

    const buffer = await readFile(filePath);
    await s3.send(
      new PutObjectCommand({
        Bucket: 'uploads',
        Key: key,
        Body: buffer,
        ContentType: CONTENT_TYPES[extension] || 'application/octet-stream',
      })
    );

    const url = `https://${process.env.SUPABASE_PROJECT_REF}.supabase.co/storage/v1/object/public/uploads/${key}`;
    await prisma.pageDocument.update({ where: { id: doc.id }, data: { url } });

    migrated += 1;
    console.log(`تم ترحيل المستند ${doc.id}: ${filename}`);
  }

  console.log(`انتهى. تم الترحيل: ${migrated}، تم التخطي: ${skipped}.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
