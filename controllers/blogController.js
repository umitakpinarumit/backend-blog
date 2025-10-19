const Blog = require('../models/Blog');

// @desc    Get all blogs
// @route   GET /api/blogs
// @access  Public
exports.getBlogs = async (req, res, next) => {
  try {
    let query;

    // Copy req.query
    const reqQuery = { ...req.query };

    // Fields to exclude
    const removeFields = ['select', 'sort', 'page', 'limit', 'search'];

    // Loop over removeFields and delete them from reqQuery
    removeFields.forEach(param => delete reqQuery[param]);

    // Create query string
    let queryStr = JSON.stringify(reqQuery);

    // Create operators ($gt, $gte, etc)
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

    // Finding resource
    query = Blog.find(JSON.parse(queryStr));

    // Search functionality
    if (req.query.search) {
      query = query.find({
        $text: { $search: req.query.search }
      });
    }

    // Only show published blogs for non-admin users
    if (!req.user || req.user.role !== 'admin') {
      query = query.find({ status: 'published' });
    }

    // Select Fields
    if (req.query.select) {
      const fields = req.query.select.split(',').join(' ');
      query = query.select(fields);
    }

    // Sort
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await Blog.countDocuments(query);

    query = query.skip(startIndex).limit(limit);

    // Populate
    query = query.populate({
      path: 'author',
      select: 'name profileImage'
    }).populate('categories', 'name slug color')
      .populate('tags', 'name slug color');

    // Executing query
    const blogs = await query;

    // Pagination result
    const pagination = {};

    if (endIndex < total) {
      pagination.next = {
        page: page + 1,
        limit
      };
    }

    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit
      };
    }

    res.status(200).json({
      success: true,
      count: blogs.length,
      total,
      pagination,
      data: blogs
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single blog
// @route   GET /api/blogs/:id
// @access  Public
exports.getBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate({
        path: 'author',
        select: 'name profileImage bio'
      })
      .populate('categories', 'name slug color')
      .populate('tags', 'name slug color')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'name profileImage'
        }
      });

    if (!blog) {
      return res.status(404).json({
        success: false,
        error: 'Blog bulunamadı'
      });
    }

    res.status(200).json({
      success: true,
      data: blog
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get blog by slug
// @route   GET /api/blogs/slug/:slug
// @access  Public
exports.getBlogBySlug = async (req, res, next) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug })
      .populate({
        path: 'author',
        select: 'name profileImage bio'
      })
      .populate('categories', 'name slug color')
      .populate('tags', 'name slug color')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'name profileImage'
        }
      });

    if (!blog) {
      return res.status(404).json({
        success: false,
        error: 'Blog bulunamadı'
      });
    }

    res.status(200).json({
      success: true,
      data: blog
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new blog
// @route   POST /api/blogs
// @access  Private
exports.createBlog = async (req, res, next) => {
  try {
    // Add user to req.body
    req.body.author = req.user.id;

    const blog = await Blog.create(req.body);

    res.status(201).json({
      success: true,
      data: blog
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update blog
// @route   PUT /api/blogs/:id
// @access  Private
exports.updateBlog = async (req, res, next) => {
  try {
    let blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        error: 'Blog bulunamadı'
      });
    }

    // Make sure user is blog owner or admin
    if (blog.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Bu blog yazısını güncelleme yetkiniz yok'
      });
    }

    blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: blog
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
// @access  Private
exports.deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        error: 'Blog bulunamadı'
      });
    }

    // Make sure user is blog owner or admin
    if (blog.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Bu blog yazısını silme yetkiniz yok'
      });
    }

    await blog.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Like/Unlike blog
// @route   POST /api/blogs/:id/like
// @access  Private
exports.likeBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        error: 'Blog bulunamadı'
      });
    }

    // Check if blog has already been liked
    const likeIndex = blog.likes.findIndex(
      like => like.user.toString() === req.user.id
    );

    if (likeIndex > -1) {
      // Unlike
      blog.likes.splice(likeIndex, 1);
    } else {
      // Like
      blog.likes.unshift({ user: req.user.id });
    }

    await blog.save();

    res.status(200).json({
      success: true,
      data: {
        likesCount: blog.likesCount,
        isLiked: likeIndex === -1
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Increment blog view count
// @route   POST /api/blogs/:id/view
// @access  Public
exports.incrementView = async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!blog) {
      return res.status(404).json({
        success: false,
        error: 'Blog bulunamadı'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        views: blog.views
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get similar blogs
// @route   GET /api/blogs/:id/similar
// @access  Public
exports.getSimilarBlogs = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        error: 'Blog bulunamadı'
      });
    }

    // Find blogs with same categories or tags
    const similarBlogs = await Blog.find({
      _id: { $ne: blog._id },
      status: 'published',
      $or: [
        { categories: { $in: blog.categories } },
        { tags: { $in: blog.tags } }
      ]
    })
      .limit(5)
      .select('title slug excerpt featuredImage createdAt author')
      .populate('author', 'name profileImage');

    res.status(200).json({
      success: true,
      count: similarBlogs.length,
      data: similarBlogs
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload blog image
// @route   POST /api/blogs/upload-image
// @access  Private
exports.uploadBlogImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'Lütfen bir resim dosyası yükleyin'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        filename: req.file.filename,
        url: `/uploads/blogs/${req.file.filename}`
      }
    });
  } catch (error) {
    next(error);
  }
};

