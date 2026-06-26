import express from 'express';
import { body, validationResult } from 'express-validator';
import {
  registerUser,
  loginUser,
  logoutUser,
  forgotPassword,
  verifyOtp,
  resetPassword,
  refreshToken,
  getUserProfile,
  updateUserProfile,
} from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Middleware to handle validation errors
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    return next(new Error(errors.array().map((e) => e.msg).join(', ')));
  }
  next();
};

// Route Definitions with validations
router.post(
  '/register',
  [
    body('fullName').notEmpty().withMessage('Full name is required'),
    body('username').notEmpty().withMessage('Username is required'),
    body('email').isEmail().withMessage('Please include a valid email'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
  ],
  validate,
  registerUser
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please include a valid email'),
    body('password').exists().withMessage('Password is required'),
  ],
  validate,
  loginUser
);

router.post('/logout', logoutUser);

router.post(
  '/forgot-password',
  [body('email').isEmail().withMessage('Please include a valid email')],
  validate,
  forgotPassword
);

router.post(
  '/verify-otp',
  [
    body('email').isEmail().withMessage('Please include a valid email'),
    body('otp').notEmpty().withMessage('OTP is required'),
  ],
  validate,
  verifyOtp
);

router.post(
  '/reset-password',
  [
    body('email').isEmail().withMessage('Please include a valid email'),
    body('newPassword')
      .isLength({ min: 6 })
      .withMessage('New password must be at least 6 characters'),
  ],
  validate,
  resetPassword
);

router.post(
  '/refresh-token',
  [body('refreshToken').notEmpty().withMessage('Refresh token is required')],
  validate,
  refreshToken
);

router.get('/me', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

export default router;
