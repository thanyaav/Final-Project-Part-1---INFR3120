/*var express = require('express');
var router = express.Router();

# GET users listing. 
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

module.exports = router;*/

const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register a user
router.post('/register', function(req, res) {

  if (!req.body.name || !req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  bcrypt.hash(req.body.password, 10)
    .then(function(hash) {

      const user = new User({
        name: req.body.name,
        email: req.body.email,
        password: hash
      });

      return user.save();
    })
    .then(function() {
      res.json({ message: 'Registration successful' });
    })
    .catch(function() {
      res.status(400).json({ message: 'Registration failed' });
    });
});

// Logging In
router.post('/login', function(req, res) {

  User.findOne({ email: req.body.email })
    .then(function(user) {

      if (user && bcrypt.compareSync(req.body.password, user.password)) {

        const token = jwt.sign(
          { id: user._id },
          process.env.JWT_SECRET,
          { expiresIn: '1h' }
        );

        res.json({ token: token });

      } else {
        res.status(401).json({ message: 'Invalid login' });
      }
    })
});

module.exports = router;