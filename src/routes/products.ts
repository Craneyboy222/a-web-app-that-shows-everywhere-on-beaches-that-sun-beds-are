import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Product, User } from '../models'; // Assuming models are defined in a separate file
import { authenticateToken, authorizeAdmin } from '../middleware/auth'; // Custom middleware for authentication and authorization
import { logger } from '../utils/logger'; // Custom logger utility

const router = express.Router();

// Middleware for error handling
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'An unexpected error occurred' });
};

// Add a new product
router.post('/products', [
  authenticateToken,
  authorizeAdmin,
  check('name').isString().notEmpty(),
  check('location').isString().notEmpty(),
  check('price').isDecimal(),
  check('availability').isBoolean()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, location, price, availability } = req.body;
    const newProduct = await Product.create({ name, location, price, availability });
    res.status(201).json(newProduct);
  } catch (err) {
    next(err);
  }
}, errorHandler);

// Get all products
router.get('/products', authenticateToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await Product.findAll();
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
}, errorHandler);

// Get a specific product
router.get('/products/:id', authenticateToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
}, errorHandler);

// Update a product
router.put('/products/:id', [
  authenticateToken,
  authorizeAdmin,
  check('name').optional().isString().notEmpty(),
  check('location').optional().isString().notEmpty(),
  check('price').optional().isDecimal(),
  check('availability').optional().isBoolean()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    const updatedProduct = await product.update(req.body);
    res.status(200).json(updatedProduct);
  } catch (err) {
    next(err);
  }
}, errorHandler);

// Delete a product
router.delete('/products/:id', authenticateToken, authorizeAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    await product.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}, errorHandler);

export default router;
