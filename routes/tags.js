const express = require('express');
const {
  getTags,
  getTag,
  getTagBySlug,
  createTag,
  updateTag,
  deleteTag
} = require('../controllers/tagController');
const { protect, authorize } = require('../middleware/auth');
const { tagValidation, validate } = require('../middleware/validation');

const router = express.Router();

router.route('/')
  .get(getTags)
  .post(protect, authorize('admin'), tagValidation, validate, createTag);

router.get('/slug/:slug', getTagBySlug);

router.route('/:id')
  .get(getTag)
  .put(protect, authorize('admin'), tagValidation, validate, updateTag)
  .delete(protect, authorize('admin'), deleteTag);

module.exports = router;

