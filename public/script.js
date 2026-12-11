// 1) Client-side validation: show a message before sending invalid data.
//    The server validates again, because client checks can be bypassed.
document.getElementById('bmi-form').addEventListener('submit', function (event) {
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value);
  const box = document.getElementById('client-error');
  const errors = [];

  if (!Number.isFinite(weight) || weight <= 0) errors.push('Weight must be a positive number.');
  if (!Number.isFinite(height) || height <= 0) errors.push('Height must be a positive number (in cm).');

  if (errors.length > 0) {
    event.preventDefault(); // stop the form from being sent
    box.innerHTML = '<ul>' + errors.map((e) => '<li>' + e + '</li>').join('') + '</ul>';
    box.classList.remove('hidden');
  } else {
    box.classList.add('hidden');
  }
});

// 2) Health tip widget: shows a random tip on button click
const tips = [
  'Drink a glass of water before each meal. 💧',
  'Walk at least 8,000 steps a day. 🚶',
  'Sleep 7–9 hours: it helps your metabolism. 😴',
  'Fill half your plate with vegetables. 🥦',
  'Take a 5-minute stretch break every hour. 🧘',
  'Climb the stairs instead of taking the lift. 🪜',
  'Fruit is the best dessert. 🍎',
];
document.getElementById('next-tip').addEventListener('click', function () {
  const tip = document.getElementById('tip');
  let next;
  do { next = tips[Math.floor(Math.random() * tips.length)]; } while (next === tip.textContent);
  tip.textContent = next;
  tip.classList.remove('pop');
  void tip.offsetWidth; // restart the CSS animation
  tip.classList.add('pop');
});

// 3) Confetti celebration when the result is "Normal weight"
if (document.body.dataset.category === 'normal') {
  const box = document.getElementById('confetti');
  const symbols = ['🎉', '✨', '🎊', '⭐', '💚'];
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement('span');
    piece.textContent = symbols[i % symbols.length];
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.animationDelay = Math.random() * 1.5 + 's';
    piece.style.fontSize = 14 + Math.random() * 16 + 'px';
    box.appendChild(piece);
  }
  setTimeout(() => box.remove(), 5000);
}
