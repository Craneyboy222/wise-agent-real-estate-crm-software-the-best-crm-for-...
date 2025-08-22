/* File upload service with S3 support */
import AWS from 'aws-sdk';
import { Request, Response, NextFunction } from 'express';
import multer from 'multer';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
});

const upload = multer({
  storage: multer.memoryStorage()
});

export class FileService {
  public async uploadFile(req: Request, res: Response, next: NextFunction) {
    try {
      const uploadSingle = upload.single('file');

      uploadSingle(req, res, async (err) => {
        if (err) {
          console.error('Error uploading file:', err);
          return next(err);
        }

        const params = {
          Bucket: process.env.S3_BUCKET_NAME!,
          Key: Date.now().toString() + '-' + req.file.originalname,
          Body: req.file.buffer,
          ContentType: req.file.mimetype,
        };

        s3.upload(params, (s3Err, data) => {
          if (s3Err) {
            console.error('Error uploading to S3:', s3Err);
            return next(s3Err);
          }
          res.json({ message: 'File uploaded successfully', url: data.Location });
        });
      });
    } catch (error) {
      console.error('Error in file upload:', error);
      next(error);
    }
  }
}