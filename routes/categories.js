const express = require('express');
const {
  getCategories,
  getCategory,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');
const { protect, authorize } = require('../middleware/auth');
const { categoryValidation, validate } = require('../middleware/validation');

const router = express.Router();

router.route('/')
  .get(getCategories)
  .post(protect, authorize('admin'), categoryValidation, validate, createCategory);

router.get('/slug/:slug', getCategoryBySlug);

router.route('/:id')
  .get(getCategory)
  .put(protect, authorize('admin'), categoryValidation, validate, updateCategory)
  .delete(protect, authorize('admin'), deleteCategory);

module.exports = router;

