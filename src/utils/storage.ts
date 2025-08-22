import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export async function uploadToS3(bucket: string, key: string, body: Buffer | string): Promise<void> {
  try {
    await s3.putObject({ Bucket: bucket, Key: key, Body: body }).promise();
    console.log(`File uploaded to S3: ${key}`);
  } catch (error) {
    console.error('Error uploading to S3:', error);
  }
}

export async function downloadFromS3(bucket: string, key: string): Promise<Buffer> {
  try {
    const data = await s3.getObject({ Bucket: bucket, Key: key }).promise();
    return data.Body as Buffer;
  } catch (error) {
    console.error('Error downloading from S3:', error);
    throw new Error('File not found');
  }
}