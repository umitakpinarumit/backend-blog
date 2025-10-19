const Tag = require('../models/Tag');

// @desc    Get all tags
// @route   GET /api/tags
// @access  Public
exports.getTags = async (req, res, next) => {
  try {
    const tags = await Tag.find().sort('name');

    res.status(200).json({
      success: true,
      count: tags.length,
      data: tags
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single tag
// @route   GET /api/tags/:id
// @access  Public
exports.getTag = async (req, res, next) => {
  try {
    const tag = await Tag.findById(req.params.id)
      .populate({
        path: 'blogs',
        select: 'title slug excerpt featuredImage createdAt views likesCount',
        match: { status: 'published' }
      });

    if (!tag) {
      return res.status(404).json({
        success: false,
        error: 'Etiket bulunamadı'
      });
    }

    res.status(200).json({
      success: true,
      data: tag
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get tag by slug
// @route   GET /api/tags/slug/:slug
// @access  Public
exports.getTagBySlug = async (req, res, next) => {
  try {
    const tag = await Tag.findOne({ slug: req.params.slug })
      .populate({
        path: 'blogs',
        select: 'title slug excerpt featuredImage createdAt views likesCount',
        match: { status: 'published' }
      });

    if (!tag) {
      return res.status(404).json({
        success: false,
        error: 'Etiket bulunamadı'
      });
    }

    res.status(200).json({
      success: true,
      data: tag
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new tag
// @route   POST /api/tags
// @access  Private/Admin
exports.createTag = async (req, res, next) => {
  try {
    const tag = await Tag.create(req.body);

    res.status(201).json({
      success: true,
      data: tag
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update tag
// @route   PUT /api/tags/:id
// @access  Private/Admin
exports.updateTag = async (req, res, next) => {
  try {
    const tag = await Tag.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!tag) {
      return res.status(404).json({
        success: false,
        error: 'Etiket bulunamadı'
      });
    }

    res.status(200).json({
      success: true,
      data: tag
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete tag
// @route   DELETE /api/tags/:id
// @access  Private/Admin
exports.deleteTag = async (req, res, next) => {
  try {
    const tag = await Tag.findByIdAndDelete(req.params.id);

    if (!tag) {
      return res.status(404).json({
        success: false,
        error: 'Etiket bulunamadı'
      });
    }

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

