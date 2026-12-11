// Business logic: pure functions with no Express code, easy to test.

// Converts a form value to a number and checks the rules from the assignment:
// the value must be present, a finite number and strictly greater than 0.
function validateInput(weight, height) {
  const errors = [];
  const weightNum = Number(weight);
  const heightNum = Number(height);

  if (weight === undefined || String(weight).trim() === '') {
    errors.push('Weight is required.');
  } else if (!Number.isFinite(weightNum) || weightNum <= 0) {
    errors.push('Weight must be a positive number.');
  }

  if (height === undefined || String(height).trim() === '') {
    errors.push('Height is required.');
  } else if (!Number.isFinite(heightNum) || heightNum <= 0) {
    errors.push('Height must be a positive number.');
  }

  return { errors, weightNum, heightNum };
}

// BMI = weight (kg) / height^2 (m)
// heightM must already be in meters (the controller converts cm -> m).
function calculateBMI(weightKg, heightM) {
  return weightKg / (heightM * heightM);
}

// Category thresholds from the assignment.
// The task text says "Normal: 18.5 <= BMI < 24.9" and "Overweight: 25 <= BMI < 29.9",
// which leaves gaps (24.9-25 and 29.9-30). We close the gaps with the WHO limits 25 and 30.
function getCategory(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

module.exports = { validateInput, calculateBMI, getCategory };
