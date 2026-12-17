// Public read endpoints are served with "revalidate every time": the browser
// keeps a copy but must ask the server first, and Express's automatic ETag
// turns an unchanged response into a tiny 304. Result: repeat visits are fast
// AND an admin edit shows up on the very next load — the old fixed
// `max-age=60` window made saved changes look like they "didn't arrive".
const cacheControl = () => (req, res, next) => {
  res.set('Cache-Control', 'public, max-age=0, must-revalidate');
  next();
};

module.exports = cacheControl;
