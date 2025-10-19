const mongoose = require('mongoose');

const TagSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Lütfen etiket adı girin'],
    unique: true,
    trim: true,
    maxlength: [30, 'Etiket adı 30 karakterden uzun olamaz']
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  color: {
    type: String,
    default: '#6B7280'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for tag's blogs
TagSchema.virtual('blogs', {
  ref: 'Blog',
  localField: '_id',
  foreignField: 'tags',
  justOne: false
});

// Create slug from name before save
TagSchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

// Create index
TagSchema.index({ name: 'text' });
TagSchema.index({ slug: 1 });

module.exports = mongoose.model('Tag', TagSchema);

