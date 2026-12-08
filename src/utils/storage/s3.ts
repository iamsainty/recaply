import "server-only";

import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const bucketName = process.env.AWS_S3_BUCKET_NAME;
const region = process.env.AWS_REGION;

if (!bucketName || !region) {
  throw new Error("AWS S3 environment variables are missing");
}

const s3Client = new S3Client({
  region,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

export async function uploadOgImage(
  recapId: string,
  imageBuffer: Uint8Array
): Promise<string> {
  const key = `og/recap-${recapId}`;

  await s3Client.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: imageBuffer,
      ContentType: "image/png",
      CacheControl: "public, max-age=31536000, immutable",
    })
  );

  return `${process.env.AWS_S3_PUBLIC_URL}/${key}`;
}
