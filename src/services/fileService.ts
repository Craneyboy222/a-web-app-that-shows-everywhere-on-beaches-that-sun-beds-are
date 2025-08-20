import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';

export class FileService {
  private s3: AWS.S3;

  constructor() {
    this.s3 = new AWS.S3();
  }

  public upload() {
    return multer({
      storage: multerS3({
        s3: this.s3,
        bucket: process.env.S3_BUCKET_NAME,
        key: function (req, file, cb) {
          cb(null, Date.now().toString() + '-' + file.originalname);
        },
      }),
    });
  }
}
