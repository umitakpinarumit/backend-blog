const Comment = require('../models/Comment');
const Blog = require('../models/Blog');

// @desc    Get all comments for a blog
// @route   GET /api/comments/blog/:blogId
// @access  Public
exports.getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ 
      blog: req.params.blogId,
      parentComment: null // Only get top-level comments
    })
      .populate('author', 'name profileImage')
      .populate({
        path: 'replies',
        populate: {
          path: 'author',
          select: 'name profileImage'
        }
      })
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: comments.length,
      data: comments
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single comment
// @route   GET /api/comments/:id
// @access  Public
exports.getComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id)
      .populate('author', 'name profileImage')
      .populate({
        path: 'replies',
        populate: {
          path: 'author',
          select: 'name profileImage'
        }
      });

    if (!comment) {
      return res.status(404).json({
        success: false,
        error: 'Yorum bulunamadı'
      });
    }

    res.status(200).json({
      success: true,
      data: comment
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new comment
// @route   POST /api/comments
// @access  Private
exports.createComment = async (req, res, next) => {
  try {
    const { content, blog, parentComment } = req.body;

    // Check if blog exists
    const blogExists = await Blog.findById(blog);

    if (!blogExists) {
      return res.status(404).json({
        success: false,
        error: 'Blog bulunamadı'
      });
    }

    // If it's a reply, check if parent comment exists
    if (parentComment) {
      const parentExists = await Comment.findById(parentComment);
      if (!parentExists) {
        return res.status(404).json({
          success: false,
          error: 'Ana yorum bulunamadı'
        });
      }
    }

    const comment = await Comment.create({
      content,
      blog,
      author: req.user.id,
      parentComment: parentComment || null
    });

    const populatedComment = await Comment.findById(comment._id)
      .populate('author', 'name profileImage');

    res.status(201).json({
      success: true,
      data: populatedComment
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update comment
// @route   PUT /api/comments/:id
// @access  Private
exports.updateComment = async (req, res, next) => {
  try {
    let comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        error: 'Yorum bulunamadı'
      });
    }

    // Make sure user is comment owner
    if (comment.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Bu yorumu güncelleme yetkiniz yok'
      });
    }

    comment = await Comment.findByIdAndUpdate(
      req.params.id, 
      { content: req.body.content },
      {
        new: true,
        runValidators: true
      }
    ).populate('author', 'name profileImage');

    res.status(200).json({
      success: true,
      data: comment
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete comment
// @route   DELETE /api/comments/:id
// @access  Private
exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        error: 'Yorum bulunamadı'
      });
    }

    // Make sure user is comment owner or admin
    if (comment.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Bu yorumu silme yetkiniz yok'
      });
    }

    // Delete all replies to this comment
    await Comment.deleteMany({ parentComment: comment._id });

    await comment.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Like/Unlike comment
// @route   POST /api/comments/:id/like
// @access  Private
exports.likeComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        error: 'Yorum bulunamadı'
      });
    }

    // Check if comment has already been liked
    const likeIndex = comment.likes.findIndex(
      like => like.user.toString() === req.user.id
    );

    if (likeIndex > -1) {
      // Unlike
      comment.likes.splice(likeIndex, 1);
    } else {
      // Like
      comment.likes.unshift({ user: req.user.id });
    }

    await comment.save();

    res.status(200).json({
      success: true,
      data: {
        likesCount: comment.likesCount,
        isLiked: likeIndex === -1
      }
    });
  } catch (error) {
    next(error);
  }
};

