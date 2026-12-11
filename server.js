// Entry point: starts the HTTP server on port 3000.
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`BMI Calculator is running at http://localhost:${PORT}`);
});
