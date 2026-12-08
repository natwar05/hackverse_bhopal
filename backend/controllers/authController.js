const crypto = require('crypto');
const User = require('../models/User');
const { generateToken, formatUserResponse } = require('../services/authService');

/**
 * @desc    Register a new student account
 * @route   POST /api/auth/register
 * @access  Public
 */
async function registerUser(req, res, next) {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      res.status(400);
      throw new Error('Please fill in all required fields.');
    }

    if (password.length < 6) {
      res.status(400);
      throw new Error('Password must be at least 6 characters long.');
    }

    if (password !== confirmPassword) {
      res.status(400);
      throw new Error('Passwords do not match.');
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      res.status(409);
      throw new Error('An account with this email already exists.');
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
    });

    const token = generateToken(user._id);

    res.status(201).json({
      message: 'Account created successfully.',
      token,
      user: formatUserResponse(user),
    });
  } catch (error) {
    next(error);
  }
}

/**
 * @desc    Authenticate student and return JWT token
 * @route   POST /api/auth/login
 * @access  Public
 */
async function loginUser(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Please enter both email and password.');
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error('Invalid email or password.');
    }

    const token = generateToken(user._id);

    res.json({
      message: 'Logged in successfully.',
      token,
      user: formatUserResponse(user),
    });
  } catch (error) {
    next(error);
  }
}

/**
 * @desc    Get currently logged-in student's profile
 * @route   GET /api/auth/me
 * @access  Private
 */
async function getMe(req, res) {
  res.json({
    user: formatUserResponse(req.user),
  });
}

/**
 * @desc    Update logged-in student's name and optionally password
 * @route   PUT /api/auth/profile
 * @access  Private
 */
async function updateProfile(req, res, next) {
  try {
    const { name, currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');

    if (!user) {
      res.status(404);
      throw new Error('User not found.');
    }

    if (name !== undefined) {
      if (!name.trim() || name.trim().length < 2) {
        res.status(400);
        throw new Error('Full name must be at least 2 characters.');
      }
      user.name = name.trim();
    }

    // Only update password if the student entered a new password
    if (newPassword) {
      if (!currentPassword) {
        res.status(400);
        throw new Error('Please enter your current password to set a new one.');
      }
      const isMatch = await user.matchPassword(currentPassword);
      if (!isMatch) {
        res.status(400);
        throw new Error('Current password is incorrect.');
      }
      if (newPassword.length < 6) {
        res.status(400);
        throw new Error('New password must be at least 6 characters.');
      }
      user.password = newPassword;
    }

    await user.save();

    res.json({
      message: 'Profile updated successfully.',
      user: formatUserResponse(user),
    });
  } catch (error) {
    next(error);
  }
}

/**
 * @desc    Generate a password reset code for a student email
 * @route   POST /api/auth/forgot-password
 * @access  Public
 */
async function forgotPassword(req, res, next) {
  try {
    const { email } = req.body;
    if (!email) {
      res.status(400);
      throw new Error('Please enter your account email.');
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      // Return generic success message to avoid leaking which emails are registered
      return res.json({
        message: 'If an account matches that email, a reset code has been generated.',
      });
    }

    const rawResetCode = crypto.randomBytes(3).toString('hex').toUpperCase();
    user.resetPasswordToken = crypto.createHash('sha256').update(rawResetCode).digest('hex');
    user.resetPasswordExpire = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
    await user.save({ validateBeforeSave: false });

    console.log(`[Learning Buddy] Password reset code for ${user.email}: ${rawResetCode}`);

    return res.json({
      message: 'If an account matches that email, a reset code has been generated.',
      // Shown only in non-production environments so local students can test without SMTP
      devResetCode: process.env.NODE_ENV === 'production' ? undefined : rawResetCode,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * @desc    Reset password using the generated reset code
 * @route   POST /api/auth/reset-password
 * @access  Public
 */
async function resetPassword(req, res, next) {
  try {
    const { email, resetCode, newPassword, confirmPassword } = req.body;

    if (!email || !resetCode || !newPassword || !confirmPassword) {
      res.status(400);
      throw new Error('Please fill in all fields.');
    }

    if (newPassword.length < 6) {
      res.status(400);
      throw new Error('New password must be at least 6 characters.');
    }

    if (newPassword !== confirmPassword) {
      res.status(400);
      throw new Error('Passwords do not match.');
    }

    const hashedCode = crypto
      .createHash('sha256')
      .update(resetCode.trim().toUpperCase())
      .digest('hex');

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
      resetPasswordToken: hashedCode,
      resetPasswordExpire: { $gt: Date.now() },
    }).select('+password +resetPasswordToken +resetPasswordExpire');

    if (!user) {
      res.status(400);
      throw new Error('Invalid or expired reset code.');
    }

    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    res.json({
      message: 'Password reset successful. You can now sign in with your new password.',
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  registerUser,
  loginUser,
  getMe,
  updateProfile,
  forgotPassword,
  resetPassword,
};
