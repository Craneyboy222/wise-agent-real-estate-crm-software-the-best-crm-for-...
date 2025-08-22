import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { verifyToken } from '../middleware/auth';
import { Product } from '../models/Product';
import logger from '../utils/logger';

const router = express.Router();

// Middleware for request validation
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Get all products
router.get('/', verifyToken, async (req: Request, res: Response) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    logger.error('Error fetching products:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create a new product
router.post(
  '/',
  verifyToken,
  body('name').isString().notEmpty(),
  body('description').isString().optional(),
  body('price').isNumeric(),
  validateRequest,
  async (req: Request, res: Response) => {
    try {
      const { name, description, price } = req.body;
      const newProduct = await Product.create({ name, description, price });
      res.status(201).json(newProduct);
    } catch (error) {
      logger.error('Error creating product:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Update a product
router.put(
  '/:productId',
  verifyToken,
  body('name').isString().optional(),
  body('description').isString().optional(),
  body('price').isNumeric().optional(),
  validateRequest,
  async (req: Request, res: Response) => {
    try {
      const { productId } = req.params;
      const { name, description, price } = req.body;
      const product = await Product.findByPk(productId);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      product.name = name || product.name;
      product.description = description || product.description;
      product.price = price || product.price;
      await product.save();
      res.json(product);
    } catch (error) {
      logger.error('Error updating product:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Delete a product
router.delete('/:productId', verifyToken, async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    await product.destroy();
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting product:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
