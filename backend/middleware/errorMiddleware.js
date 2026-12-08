/**
 * Handles requests to undefined API routes.
 */
function notFound(req, res, next) {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
}

/**
 * Central error-handling middleware so every failed request returns clean JSON.
 */
function errorHandler(err, req, res, next) {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Something went wrong on the server.';

  // Handle Mongoose validation errors cleanly
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join('. ');
  }

  // Handle MongoDB duplicate key errors (e.g., duplicate email)
  if (err.code === 11000) {
    statusCode = 409;
    message = 'An account with that email already exists.';
  }

  res.status(statusCode).json({
    message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
}

module.exports = { notFound, errorHandler };
