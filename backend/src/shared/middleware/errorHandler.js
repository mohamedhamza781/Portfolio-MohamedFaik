// Central error handler — must be registered last, after all routes.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode && err.statusCode !== 200 ? err.statusCode : res.statusCode;
  if (!statusCode || statusCode === 200) statusCode = 500;
  let message = err.message || 'حدث خطأ في الخادم';

  // Malformed UUID in the URL (Postgres error 22P02)
  if (err.name === 'SequelizeDatabaseError' && err.parent?.code === '22P02') {
    statusCode = 404;
    message = 'العنصر المطلوب غير موجود';
  }

  // Sequelize validation error
  if (err.name === 'SequelizeValidationError') {
    statusCode = 400;
    message = err.errors.map((e) => e.message).join(', ');
  }

  // Unique constraint
  if (err.name === 'SequelizeUniqueConstraintError') {
    statusCode = 409;
    const field = err.errors?.[0]?.path;
    message = `القيمة مستخدمة مسبقاً${field ? ` (${field})` : ''}`;
  }

  if (statusCode >= 500) console.error(err);

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};

module.exports = errorHandler;
