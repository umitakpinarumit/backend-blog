const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Lütfen kategori adı girin'],
    unique: true,
    trim: true,
    maxlength: [50, 'Kategori adı 50 karakterden uzun olamaz']
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    maxlength: [200, 'Açıklama 200 karakterden uzun olamaz']
  },
  color: {
    type: String,
    default: '#3B82F6'
  },
  icon: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for category's blogs
CategorySchema.virtual('blogs', {
  ref: 'Blog',
  localField: '_id',
  foreignField: 'categories',
  justOne: false
});

// Create slug from name before save
CategorySchema.pre('save', function(next) {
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
CategorySchema.index({ name: 'text' });
CategorySchema.index({ slug: 1 });

module.exports = mongoose.model('Category', CategorySchema);

