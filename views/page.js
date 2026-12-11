// View: builds the HTML page. Used for both the empty form and the result.

// Escape user input before putting it into HTML (prevents XSS).
function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Per-category settings: CSS class, mascot emoji and a friendly message
const categoryInfo = {
  Underweight: { cls: 'underweight', mascot: '🥑', text: 'Time for a tasty, healthy snack!' },
  'Normal weight': { cls: 'normal', mascot: '💪', text: 'Great shape! Keep it up!' },
  Overweight: { cls: 'overweight', mascot: '🚴', text: 'A bike ride or a walk would be fun!' },
  Obese: { cls: 'obese', mascot: '🏃', text: 'Every small step counts. You can do it!' },
};

// Position of the pointer on the gauge (BMI 10..40 mapped to 0..100%)
function gaugePosition(bmi) {
  const min = 10;
  const max = 40;
  const clamped = Math.min(Math.max(bmi, min), max);
  return ((clamped - min) / (max - min)) * 100;
}

function renderPage({ result = null, errors = [], values = {} } = {}) {
  const weight = escapeHtml(values.weight);
  const height = escapeHtml(values.height);
  const info = result ? categoryInfo[result.category] : null;

  const errorBlock = errors.length
    ? `<div class="message error" role="alert"><ul>${errors
        .map((e) => `<li>${escapeHtml(e)}</li>`)
        .join('')}</ul></div>`
    : '';

  const resultBlock = result
    ? `<div class="result ${info.cls}" role="status">
         <p class="result-label">Your BMI</p>
         <p class="result-value">${result.bmi}</p>
         <p class="result-category">${result.category}</p>
       </div>`
    : '';

  // Gauge pointer: placed by the server when there is a result, idle animation otherwise
  const pointer = result
    ? `<div class="pointer" style="left:${gaugePosition(Number(result.bmi)).toFixed(1)}%"><span>${result.bmi}</span></div>`
    : `<div class="pointer idle"><span>?</span></div>`;

  const mascot = info
    ? `<div class="mascot ${info.cls}-bounce">${info.mascot}</div><p class="mascot-text">${info.text}</p>`
    : `<div class="mascot wave">👋</div><p class="mascot-text">Hi! Enter your data and let's see your BMI.</p>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body data-category="${info ? info.cls : ''}">
  <header class="top">
    <h1><span class="logo">⚖️</span> BMI Calculator</h1>
    <p>Find out your Body Mass Index in one click</p>
  </header>

  <div class="layout">
    <main class="card">
      <h2>Your data</h2>

      <div id="client-error" class="message error hidden" role="alert"></div>
      ${errorBlock}

      <form id="bmi-form" action="/calculate-bmi" method="POST" novalidate>
        <label for="weight">Weight</label>
        <div class="input-unit">
          <input type="number" id="weight" name="weight" step="0.1" min="0" placeholder="e.g. 70" value="${weight}">
          <span>kg</span>
        </div>

        <label for="height">Height</label>
        <div class="input-unit">
          <input type="number" id="height" name="height" step="1" min="0" placeholder="e.g. 175" value="${height}">
          <span>cm</span>
        </div>

        <button type="submit">Calculate BMI</button>
      </form>

      ${resultBlock}

      <table class="legend">
        <tr><td><span class="dot underweight"></span>Underweight</td><td>&lt; 18.5</td></tr>
        <tr><td><span class="dot normal"></span>Normal weight</td><td>18.5 – 24.9</td></tr>
        <tr><td><span class="dot overweight"></span>Overweight</td><td>25 – 29.9</td></tr>
        <tr><td><span class="dot obese"></span>Obese</td><td>&ge; 30</td></tr>
      </table>
    </main>

    <aside class="side">
      <section class="card widget">
        <h3>Buddy</h3>
        ${mascot}
      </section>

      <section class="card widget">
        <h3>BMI scale</h3>
        <div class="gauge">
          <div class="gauge-bar"></div>
          ${pointer}
        </div>
        <div class="gauge-labels"><span>10</span><span>18.5</span><span>25</span><span>30</span><span>40</span></div>
      </section>

      <section class="card widget">
        <h3>Health tip</h3>
        <p id="tip" class="tip">Drink a glass of water before each meal. 💧</p>
        <button type="button" id="next-tip" class="secondary">Another tip 🎲</button>
      </section>
    </aside>
  </div>

  <div id="confetti" aria-hidden="true"></div>
  <script src="/script.js"></script>
</body>
</html>`;
}

module.exports = renderPage;
