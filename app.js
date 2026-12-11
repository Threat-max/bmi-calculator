// Express application setup (middleware + routes).
// Kept separate from server.js so the app can be tested without opening a port.
const express = require('express');
const path = require('path');
const bmiRoutes = require('./routes/bmiRoutes');

const app = express();

// Built-in body parsing middleware: makes HTML form fields available in req.body
app.use(express.urlencoded({ extended: true }));

// Serve static files (CSS and client-side JS) from /public
app.use(express.static(path.join(__dirname, 'public')));

// Application routes
app.use('/', bmiRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).send('<h1>404 - Page not found</h1><a href="/">Back to calculator</a>');
});

module.exports = app;
