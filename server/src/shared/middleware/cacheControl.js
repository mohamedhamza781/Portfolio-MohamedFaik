const cacheControl = () => (req, res, next) => {
  res.set('Cache-Control', 'public, max-age=0, must-revalidate');
  next();
};

module.exports = cacheControl;
