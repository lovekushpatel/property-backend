// यदी कोई ऐसा URL हिट करे जो मौजूद नहीं है
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

// सारे एरर यहाँ आएंगे
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  
  console.error('Error:', err.message); // Server console me error dikhega

  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack, // Production me stack trace chupa denge
  });
};

export { notFound, errorHandler };