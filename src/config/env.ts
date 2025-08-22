/* Environment variables */
import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://localhost:5432/enterprise_crm';
export const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
export const AWS_S3_BUCKET = process.env.AWS_S3_BUCKET || 'your-s3-bucket';