const { body, param, validationResult } = require('express-validator');

// Validation error handler
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg
      }))
    });
  }
  next();
};

// User validation rules
exports.registerValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('İsim gereklidir')
    .isLength({ min: 2, max: 50 }).withMessage('İsim 2-50 karakter arasında olmalıdır'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email gereklidir')
    .isEmail().withMessage('Geçerli bir email adresi girin')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Şifre gereklidir')
    .isLength({ min: 6 }).withMessage('Şifre en az 6 karakter olmalıdır')
];

exports.loginValidation = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email gereklidir')
    .isEmail().withMessage('Geçerli bir email adresi girin')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Şifre gereklidir')
];

exports.updatePasswordValidation = [
  body('currentPassword')
    .notEmpty().withMessage('Mevcut şifre gereklidir'),
  body('newPassword')
    .notEmpty().withMessage('Yeni şifre gereklidir')
    .isLength({ min: 6 }).withMessage('Yeni şifre en az 6 karakter olmalıdır')
];

// Blog validation rules
exports.createBlogValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Başlık gereklidir')
    .isLength({ min: 5, max: 200 }).withMessage('Başlık 5-200 karakter arasında olmalıdır'),
  body('content')
    .trim()
    .notEmpty().withMessage('İçerik gereklidir')
    .isLength({ min: 50 }).withMessage('İçerik en az 50 karakter olmalıdır'),
  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived']).withMessage('Geçersiz durum')
];

exports.updateBlogValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 5, max: 200 }).withMessage('Başlık 5-200 karakter arasında olmalıdır'),
  body('content')
    .optional()
    .trim()
    .isLength({ min: 50 }).withMessage('İçerik en az 50 karakter olmalıdır'),
  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived']).withMessage('Geçersiz durum')
];

// Comment validation rules
exports.createCommentValidation = [
  body('content')
    .trim()
    .notEmpty().withMessage('Yorum içeriği gereklidir')
    .isLength({ min: 1, max: 1000 }).withMessage('Yorum 1-1000 karakter arasında olmalıdır'),
  body('blog')
    .notEmpty().withMessage('Blog ID gereklidir')
    .isMongoId().withMessage('Geçersiz blog ID')
];

exports.updateCommentValidation = [
  body('content')
    .trim()
    .notEmpty().withMessage('Yorum içeriği gereklidir')
    .isLength({ min: 1, max: 1000 }).withMessage('Yorum 1-1000 karakter arasında olmalıdır')
];

// Category validation rules
exports.categoryValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Kategori adı gereklidir')
    .isLength({ min: 2, max: 50 }).withMessage('Kategori adı 2-50 karakter arasında olmalıdır')
];

// Tag validation rules
exports.tagValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Etiket adı gereklidir')
    .isLength({ min: 2, max: 30 }).withMessage('Etiket adı 2-30 karakter arasında olmalıdır')
];

// MongoDB ID validation
exports.mongoIdValidation = [
  param('id')
    .isMongoId().withMessage('Geçersiz ID formatı')
];

