const express = require('express');
const {
  getComments,
  getComment,
  createComment,
  updateComment,
  deleteComment,
  likeComment
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');
const {
  createCommentValidation,
  updateCommentValidation,
  validate
} = require('../middleware/validation');
const { createLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.route('/blog/:blogId')
  .get(getComments);

router.route('/')
  .post(protect, createLimiter, createCommentValidation, validate, createComment);

router.route('/:id')
  .get(getComment)
  .put(protect, updateCommentValidation, validate, updateComment)
  .delete(protect, deleteComment);

router.post('/:id/like', protect, likeComment);

module.exports = router;

