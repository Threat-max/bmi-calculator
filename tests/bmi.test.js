// Run with: npm test  (uses the built-in Node.js test runner)
const test = require('node:test');
const assert = require('node:assert');
const { validateInput, calculateBMI, getCategory } = require('../utils/bmi');
const app = require('../app');

test('calculateBMI uses weight / height^2', () => {
  assert.strictEqual(calculateBMI(70, 1.75).toFixed(1), '22.9');
});

test('getCategory returns the right category', () => {
  assert.strictEqual(getCategory(17), 'Underweight');
  assert.strictEqual(getCategory(18.5), 'Normal weight');
  assert.strictEqual(getCategory(24.95), 'Normal weight');
  assert.strictEqual(getCategory(25), 'Overweight');
  assert.strictEqual(getCategory(30), 'Obese');
});

test('validateInput rejects empty, zero, negative and non-numeric values', () => {
  assert.ok(validateInput('', '1.7').errors.length > 0);
  assert.ok(validateInput('0', '1.7').errors.length > 0);
  assert.ok(validateInput('-5', '1.7').errors.length > 0);
  assert.ok(validateInput('abc', '1.7').errors.length > 0);
  assert.ok(validateInput('70', 'Infinity').errors.length > 0);
  assert.strictEqual(validateInput('70', '1.75').errors.length, 0);
});

test('HTTP routes', async (t) => {
  const server = app.listen(0);
  const base = `http://localhost:${server.address().port}`;
  t.after(() => server.close());

  const home = await fetch(`${base}/`);
  assert.strictEqual(home.status, 200);
  assert.match(await home.text(), /<form/);

  const ok = await fetch(`${base}/calculate-bmi`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'weight=70&height=175',
  });
  const html = await ok.text();
  assert.strictEqual(ok.status, 200);
  assert.match(html, /22\.9/);
  assert.match(html, /Normal weight/);

  const bad = await fetch(`${base}/calculate-bmi`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'weight=-1&height=',
  });
  assert.strictEqual(bad.status, 400);
});
