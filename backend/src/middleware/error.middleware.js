export const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    errors: [],
  });
};

export const errorHandler = (error, req, res, next) => {
  let statusCode = error.statusCode || error.status || 500;
  let message = error.message || 'Internal server error.';
  let errors = error.errors || [];

  if (error.code === 11000) {
    statusCode = 409;
    message = 'An account with this email already exists.';
  }

  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed.';
    errors = Object.values(error.errors).map((item) => ({ field: item.path, message: item.message }));
  }

  if (error.name === 'MongoServerSelectionError' || error.name === 'MongooseServerSelectionError' || error.message?.includes('ECONNREFUSED') || error.message?.includes('querySrv')) {
    statusCode = 503;
    message = 'The database is currently unavailable. Please try again later.';
  }

  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 && isProduction ? 'Internal server error.' : message,
    errors,
  });
};
