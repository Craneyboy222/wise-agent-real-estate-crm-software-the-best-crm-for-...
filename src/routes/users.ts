import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { authenticateToken } from '../middleware/authenticate';
import { logger } from '../middleware/logger';

const router = express.Router();
const pool = new Pool({
  user: 'your-db-user',
  host: 'localhost',
  database: 'your-db',
  password: 'your-db-password',
  port: 5432,
});

const JWT_SECRET = 'your-secret-key';

// User type definition
interface User {
  UserID: number;
  Name: string;
  Email: string;
  PasswordHash: string;
}

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// GET /api/users - Retrieve a list of users
router.get('/', authenticateToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { rows } = await pool.query('SELECT UserID, Name, Email FROM Users');
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// POST /api/users - Create a new user
router.post(
  '/',
  [
    body('name').isString().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password } = req.body;

    try {
      const passwordHash = await bcrypt.hash(password, 10);
      const { rows } = await pool.query(
        'INSERT INTO Users (Name, Email, PasswordHash) VALUES ($1, $2, $3) RETURNING UserID',
        [name, email, passwordHash]
      );

      const token = jwt.sign({ userId: rows[0].UserID }, JWT_SECRET, { expiresIn: '1h' });
      res.status(201).json({ userId: rows[0].UserID, token });
    } catch (err) {
      next(err);
    }
  }
);

// Error handling middleware should be the last piece of middleware
router.use(errorHandler);

export default router;
