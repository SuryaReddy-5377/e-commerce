import express from 'express';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getProducts);
router.post('/', protect, adminOnly, createProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);
router.put('/:id', protect, adminOnly, updateProduct);
export default router;   