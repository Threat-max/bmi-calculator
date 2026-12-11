// Controllers: read the request, call the business logic, send the response.
const { validateInput, calculateBMI, getCategory } = require('../utils/bmi');
const renderPage = require('../views/page');

// GET /  -> show the empty form
function showForm(req, res) {
  res.send(renderPage());
}

// POST /calculate-bmi -> validate, calculate, show the result
function calculate(req, res) {
  const { weight, height } = req.body; // available thanks to express.urlencoded()

  // Server-side validation (never trust the client)
  const { errors, weightNum, heightNum } = validateInput(weight, height);
  if (errors.length > 0) {
    return res.status(400).send(renderPage({ errors, values: { weight, height } }));
  }

  // The form asks for height in centimeters; the formula needs meters.
  const heightM = heightNum / 100; // 175 cm -> 1.75 m
  const bmi = calculateBMI(weightNum, heightM);
  const category = getCategory(bmi);

  res.send(
    renderPage({
      result: { bmi: bmi.toFixed(1), category },
      values: { weight, height },
    })
  );
}

module.exports = { showForm, calculate };
