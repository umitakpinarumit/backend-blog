const express = require('express');
const {
  getBlogs,
  getBlog,
  getBlogBySlug,
  createBlog,
  updateBlog,
  deleteBlog,
  likeBlog,
  incrementView,
  getSimilarBlogs,
  uploadBlogImage
} = require('../controllers/blogController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  createBlogValidation,
  updateBlogValidation,
  validate
} = require('../middleware/validation');
const { createLimiter, uploadLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.route('/')
  .get(getBlogs)
  .post(protect, createLimiter, createBlogValidation, validate, createBlog);

router.post('/upload-image', protect, uploadLimiter, upload.single('blogImage'), uploadBlogImage);

router.get('/slug/:slug', getBlogBySlug);

router.route('/:id')
  .get(getBlog)
  .put(protect, updateBlogValidation, validate, updateBlog)
  .delete(protect, deleteBlog);

router.post('/:id/like', protect, likeBlog);
router.post('/:id/view', incrementView);
router.get('/:id/similar', getSimilarBlogs);

module.exports = router;

