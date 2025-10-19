const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
  content: {
    type: String,
    required: [true, 'Lütfen yorum içeriği girin'],
    maxlength: [1000, 'Yorum 1000 karakterden uzun olamaz']
  },
  author: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  blog: {
    type: mongoose.Schema.ObjectId,
    ref: 'Blog',
    required: true
  },
  parentComment: {
    type: mongoose.Schema.ObjectId,
    ref: 'Comment',
    default: null
  },
  likes: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  likesCount: {
    type: Number,
    default: 0
  },
  isEdited: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for comment's replies
CommentSchema.virtual('replies', {
  ref: 'Comment',
  localField: '_id',
  foreignField: 'parentComment',
  justOne: false
});

// Update likesCount and timestamps
CommentSchema.pre('save', function(next) {
  this.likesCount = this.likes.length;
  
  if (this.isModified('content')) {
    this.isEdited = true;
    this.updatedAt = Date.now();
  }
  
  next();
});

// Update blog's commentsCount when comment is added
CommentSchema.post('save', async function() {
  const Blog = mongoose.model('Blog');
  const commentsCount = await this.constructor.countDocuments({ 
    blog: this.blog,
    parentComment: null // Only count top-level comments
  });
  await Blog.findByIdAndUpdate(this.blog, { commentsCount });
});

// Update blog's commentsCount when comment is removed
CommentSchema.post('remove', async function() {
  const Blog = mongoose.model('Blog');
  const commentsCount = await this.constructor.countDocuments({ 
    blog: this.blog,
    parentComment: null // Only count top-level comments
  });
  await Blog.findByIdAndUpdate(this.blog, { commentsCount });
});

// Create indexes
CommentSchema.index({ blog: 1, createdAt: -1 });
CommentSchema.index({ author: 1 });
CommentSchema.index({ parentComment: 1 });

module.exports = mongoose.model('Comment', CommentSchema);

