import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Pool } from 'pg';
import { Request, Response, NextFunction } from 'express';

// Database connection
const pool = new Pool();

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const JWT_EXPIRATION = '1h';

// Types
interface User {
  userID: number;
  name: string;
  email: string;
  passwordHash: string;
}

// Authentication Service
class AuthService {
  // Register a new user
  async register(name: string, email: string, password: string): Promise<User> {
    const client = await pool.connect();
    try {
      const passwordHash = await bcrypt.hash(password, 10);
      const result = await client.query(
        'INSERT INTO Users (Name, Email, PasswordHash) VALUES ($1, $2, $3) RETURNING *',
        [name, email, passwordHash]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error in AuthService.register:', error);
      throw new Error('Unable to register user');
    } finally {
      client.release();
    }
  }

  // Authenticate user and generate token
  async login(email: string, password: string): Promise<string> {
    const client = await pool.connect();
    try {
      const result = await client.query('SELECT * FROM Users WHERE Email = $1', [email]);
      const user = result.rows[0];

      if (!user || !(await bcrypt.compare(password, user.passwordhash))) {
        throw new Error('Invalid email or password');
      }

      const token = jwt.sign({ userId: user.userid }, JWT_SECRET, {
        expiresIn: JWT_EXPIRATION,
      });

      return token;
    } catch (error) {
      console.error('Error in AuthService.login:', error);
      throw new Error('Authentication failed');
    } finally {
      client.release();
    }
  }

  // Middleware to verify JWT
  verifyToken(req: Request, res: Response, next: NextFunction) {
    const token = req.headers['authorization'];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({ error: 'Failed to authenticate token' });
      }
      // Save userId for use in other routes
      req.body.userId = (decoded as any).userId;
      next();
    });
  }
}

export default new AuthService();
