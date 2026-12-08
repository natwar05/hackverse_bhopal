const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Protects private routes by checking for a valid Bearer JWT token
 * in the Authorization header and attaching req.user.
 */
async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401);
      throw new Error('Not authorized. Please log in to continue.');
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      res.status(401);
      throw new Error('Account no longer exists. Please log in again.');
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      res.status(401);
      return next(new Error('Your session has expired. Please log in again.'));
    }
    return next(error);
  }
}

module.exports = { protect };
