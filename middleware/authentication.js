const jwt = require('jsonwebtoken');

// Checks if user is authenticated
function auth(req, res, next) {

  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).send('Login required');
  }

  jwt.verify(token, process.env.JWT_SECRET, function(err) {
    if (err) {
      res.status(401).send('Invalid token');
    } else {
      next();
    }
  });
}

module.exports = auth;