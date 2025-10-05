const express = require('express');
const {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  getUserProgress,
  getUsers,
  deleteUser,
  logout
} = require('../controllers/userController');

const { protect, authorize } = require('../middleware/auth');
const {
  validateUserRegistration,
  validateUserLogin
} = require('../middleware/validation');

const router = express.Router();

// Public routes
router.post('/register', validateUserRegistration, register);
router.post('/login', validateUserLogin, login);

// Protected routes
router.use(protect); // All routes below this middleware are protected

router.get('/me', getMe);
router.put('/me', updateProfile);
router.put('/change-password', changePassword);
router.get('/progress', getUserProgress);
router.post('/logout', logout);

// Admin only routes
router.get('/', authorize('admin'), getUsers);
router.delete('/:id', authorize('admin'), deleteUser);

module.exports = router;
