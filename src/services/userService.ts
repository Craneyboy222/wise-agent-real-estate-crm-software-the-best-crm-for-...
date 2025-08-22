import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { body, validationResult } from 'express-validator';

// Database connection pool
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASS,
    port: parseInt(process.env.DB_PORT || '5432'),
});

// JWT secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// User type
interface User {
    userId: number;
    name: string;
    email: string;
    passwordHash: string;
}

// Create user
export const createUser = [
    body('name').isString().withMessage('Name is required.'),
    body('email').isEmail().withMessage('Valid email is required.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters.'),
    async (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, email, password } = req.body;
        try {
            const passwordHash = await bcrypt.hash(password, 10);
            const result = await pool.query(
                'INSERT INTO Users (Name, Email, PasswordHash) VALUES ($1, $2, $3) RETURNING UserID',
                [name, email, passwordHash]
            );
            const userId = result.rows[0].userid;
            res.status(201).json({ userId, name, email });
        } catch (error) {
            console.error('Error creating user:', error);
            res.status(500).send('Internal Server Error');
        }
    }
];

// Authenticate user
export const authenticateUser = [
    body('email').isEmail().withMessage('Valid email is required.'),
    body('password').exists().withMessage('Password is required.'),
    async (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;
        try {
            const result = await pool.query('SELECT * FROM Users WHERE Email = $1', [email]);
            const user: User = result.rows[0];
            if (!user) {
                return res.status(401).send('Authentication failed: user not found.');
            }

            const isMatch = await bcrypt.compare(password, user.passwordhash);
            if (!isMatch) {
                return res.status(401).send('Authentication failed: incorrect password.');
            }

            const token = jwt.sign({ userId: user.userid }, JWT_SECRET, { expiresIn: '1h' });
            res.json({ token });
        } catch (error) {
            console.error('Error authenticating user:', error);
            res.status(500).send('Internal Server Error');
        }
    }
];

// Middleware for JWT verification
export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers['authorization'];
    if (!token) {
        return res.status(401).send('Access denied. No token provided.');
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).send('Invalid token.');
        }
        req.body.userId = decoded.userId;
        next();
    });
};
