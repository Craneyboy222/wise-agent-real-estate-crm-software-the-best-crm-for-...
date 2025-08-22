import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Logger } from '../utils/logger';

// Initialize PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// JWT secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// ProductService class
class ProductService {
  // Authenticate user
  static authenticate(req: Request, res: Response, next: NextFunction) {
    const token = req.headers['authorization'];
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      req.user = decoded;
      next();
    });
  }

  // Create user
  static async createUser(req: Request, res: Response) {
    try {
      await body('email').isEmail().run(req);
      await body('name').notEmpty().run(req);
      await body('password').isLength({ min: 6 }).run(req);

      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, email, password } = req.body;
      const passwordHash = await hashPassword(password);
      const result = await pool.query(
        'INSERT INTO Users (Name, Email, PasswordHash) VALUES ($1, $2, $3) RETURNING UserID',
        [name, email, passwordHash]
      );
      res.status(201).json({ userId: result.rows[0].userid });
    } catch (error) {
      Logger.error('Error creating user', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Get users
  static async getUsers(req: Request, res: Response) {
    try {
      const result = await pool.query('SELECT UserID, Name, Email FROM Users');
      res.json(result.rows);
    } catch (error) {
      Logger.error('Error retrieving users', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Utility function to hash password
  static async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }
}

export default ProductService;
