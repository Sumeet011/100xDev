const userModel = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

function register(req, res) {
  var name = req.body.name;
  var email = req.body.email;
  var password = req.body.password;
  var role = req.body.role;
  userModel.createUser(name, email, password, role)
    .then(function(user) {
      res.status(201).json({ message: 'User registered', user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    })
    .catch(function(err) {
      res.status(400).json({ error: 'Registration failed', details: err.message });
    });
}

function login(req, res) {
  var email = req.body.email;
  var password = req.body.password;
  userModel.findUserByEmail(email)
    .then(function(user) {
      if (!user) {
        res.status(401).json({ error: 'Invalid credentials' });
        return;
      }
      bcrypt.compare(password, user.password)
        .then(function(match) {
          if (!match) {
            res.status(401).json({ error: 'Invalid credentials' });
            return;
          }
          var JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
          var token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
          res.json({ token: token });
        })
        .catch(function(err) {
          res.status(500).json({ error: 'Login failed', details: err.message });
        });
    })
    .catch(function(err) {
      res.status(500).json({ error: 'Login failed', details: err.message });
    });
}

module.exports = {
  register: register,
  login: login
};
