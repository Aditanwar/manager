export function errorHandler(err, req, res, next) {
  // Default error
  let status = err.status || err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Handle validation errors (Zod)
  if (err.name === 'ZodError' || err.issues) {
    status = 400;
    message = 'Validation failed';
    return res.status(status).json({
      error: {
        message,
        details: err.issues || err.errors || err
      }
    });
  }

  // Handle MongoDB duplicate key errors
  if (err.code === 11000) {
    status = 409;
    message = 'Resource already exists';
    return res.status(status).json({
      error: { message }
    });
  }

  // Handle MongoDB cast errors (invalid ObjectId, etc.)
  if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid ID format';
    return res.status(status).json({
      error: { message }
    });
  }

  // Handle JWT errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    status = 401;
    message = 'Invalid or expired token';
    return res.status(status).json({
      error: { message }
    });
  }

  // Handle mongoose validation errors
  if (err.name === 'ValidationError') {
    status = 400;
    message = 'Validation failed';
    const details = Object.values(err.errors).map(e => e.message);
    return res.status(status).json({
      error: {
        message,
        details
      }
    });
  }

  // Default error response
  res.status(status).json({
    error: {
      message: status === 500 && process.env.NODE_ENV === 'production'
        ? 'Internal Server Error'
        : message
    }
  });
}

