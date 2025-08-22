import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { verifyToken } from '../middleware/authMiddleware';
import { OrderService } from '../services/OrderService';

const router = express.Router();
const orderService = new OrderService();

// Middleware for logging
const logRequest = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Request validation
const orderValidationRules = [
  check('productId').isInt({ gt: 0 }).withMessage('Product ID must be a positive integer'),
  check('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  check('userId').isInt({ gt: 0 }).withMessage('User ID must be a positive integer')
];

// GET /api/orders - Retrieve a list of orders
router.get('/', verifyToken, logRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await orderService.getAllOrders();
    res.json(orders);
  } catch (err) {
    next(err);
  }
});

// POST /api/orders - Create a new order
router.post('/', verifyToken, logRequest, orderValidationRules, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { productId, quantity, userId } = req.body;
    const newOrder = await orderService.createOrder({ productId, quantity, userId });
    res.status(201).json(newOrder);
  } catch (err) {
    next(err);
  }
});

// GET /api/orders/:orderId - Retrieve an order by ID
router.get('/:orderId', verifyToken, logRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { orderId } = req.params;
    const order = await orderService.getOrderById(parseInt(orderId));
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (err) {
    next(err);
  }
});

// PUT /api/orders/:orderId - Update an existing order
router.put('/:orderId', verifyToken, logRequest, orderValidationRules, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { orderId } = req.params;
    const { productId, quantity, userId } = req.body;
    const updatedOrder = await orderService.updateOrder(parseInt(orderId), { productId, quantity, userId });
    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(updatedOrder);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/orders/:orderId - Delete an order
router.delete('/:orderId', verifyToken, logRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { orderId } = req.params;
    const deleted = await orderService.deleteOrder(parseInt(orderId));
    if (!deleted) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// Use the error handling middleware
router.use(errorHandler);

export default router;
