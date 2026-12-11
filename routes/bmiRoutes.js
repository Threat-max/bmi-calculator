// Routes: map HTTP method + URL to a controller function.
const express = require('express');
const { showForm, calculate } = require('../controllers/bmiController');

const router = express.Router();

router.get('/', showForm);               // GET  /               -> HTML form
router.post('/calculate-bmi', calculate); // POST /calculate-bmi -> calculate and show result

module.exports = router;
