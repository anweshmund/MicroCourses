const express = require('express');
const {
  getCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  enrollInCourse,
  unenrollFromCourse,
  addReview,
  getPendingCourses,
  approveCourse,
  rejectCourse,
  getMyCourses
} = require('../controllers/courseController');

const { protect, authorize, optionalAuth } = require('../middleware/auth');
const {
  validateCourseCreation,
  validateCourseUpdate,
  validateReview,
  validateObjectId,
  validatePagination,
  validateSearch
} = require('../middleware/validation');

const router = express.Router();

// Public routes
router.get('/', validatePagination, validateSearch, optionalAuth, getCourses);
router.get('/:id', validateObjectId('id'), optionalAuth, getCourse);

// Protected routes
router.use(protect); // All routes below this middleware are protected

// Course enrollment routes
router.post('/:id/enroll', validateObjectId('id'), enrollInCourse);
router.delete('/:id/enroll', validateObjectId('id'), unenrollFromCourse);

// Review routes
router.post('/:id/reviews', validateObjectId('id'), validateReview, addReview);

// User's courses
router.get('/my-courses', getMyCourses);

// Course CRUD routes
router.post('/', validateCourseCreation, createCourse);
router.put('/:id', validateObjectId('id'), validateCourseUpdate, updateCourse);
router.delete('/:id', validateObjectId('id'), deleteCourse);

// Admin only routes
router.get('/admin/pending', authorize('admin'), getPendingCourses);
router.put('/:id/approve', authorize('admin'), validateObjectId('id'), approveCourse);
router.put('/:id/reject', authorize('admin'), validateObjectId('id'), rejectCourse);

module.exports = router;
