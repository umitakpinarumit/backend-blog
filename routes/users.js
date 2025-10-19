const express = require('express');
const {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  uploadProfileImage
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.route('/')
  .get(protect, authorize('admin'), getUsers);

router.route('/:id')
  .get(getUser)
  .put(protect, updateUser)
  .delete(protect, authorize('admin'), deleteUser);

router.post('/upload-profile', protect, upload.single('profileImage'), uploadProfileImage);

module.exports = router;

