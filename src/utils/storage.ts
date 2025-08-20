import AWS from 'aws-sdk';

AWS.config.update({ region: 'us-east-1' });
const s3 = new AWS.S3();

export const uploadFile = async (bucketName: string, key: string, body: Buffer | string): Promise<void> => {
  try {
    await s3.upload({ Bucket: bucketName, Key: key, Body: body }).promise();
  } catch (error) {
    console.error('Storage upload file error:', error);
  }
};

export const deleteFile = async (bucketName: string, key: string): Promise<void> => {
  try {
    await s3.deleteObject({ Bucket: bucketName, Key: key }).promise();
  } catch (error) {
    console.error('Storage delete file error:', error);
  }
};