import { Router, Request, Response, NextFunction } from 'express';
import { checkAdminAuth } from '../middleware/auth';
import { body, validationResult } from 'express-validator';
import { createUser, getUsers, deleteUser } from '../controllers/adminController';
import { logger } from '../utils/logger';

const router = Router();

// Middleware for error handling
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Middleware for request validation
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin route to get all users
router.get('/admin/users', checkAdminAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await getUsers();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// Admin route to create a new user
router.post('/admin/users',
  checkAdminAuth,
  body('name').isString().isLength({ min: 1 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, email, password } = req.body;
      const newUser = await createUser(name, email, password);
      res.json(newUser);
    } catch (err) {
      next(err);
    }
  }
);

// Admin route to delete a user
router.delete('/admin/users/:id', checkAdminAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = parseInt(req.params.id, 10);
    await deleteUser(userId);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// Use error handler middleware
router.use(errorHandler);

export default router;
