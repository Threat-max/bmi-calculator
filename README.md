# Assignment 1: BMI Calculator with Routing in Node.js

**Student:** _Your Name_  
**Group:** _Your Group_  
**Course:** WEB Technologies 2 (Back End)

## Objective

Build a simple BMI (Body Mass Index) calculator web service with Node.js and Express. The server shows an HTML form, accepts the user's weight (kg) and height (cm) through a POST request, validates them, calculates the BMI and returns the value with a colour-coded category.

## How to run

```bash
git clone <your-repo-url>
cd bmi-calculator
npm install
npm start          # open http://localhost:3000
npm test           # optional: runs the automated tests
```

On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd install` and `npm.cmd start`.

## Project structure

```
bmi-calculator/
├── server.js                  # entry point, listens on port 3000
├── app.js                     # Express app: middleware + routes
├── routes/bmiRoutes.js        # GET / and POST /calculate-bmi
├── controllers/bmiController.js  # request handling (req -> res)
├── utils/bmi.js               # validation, BMI formula, categories
├── views/page.js              # builds the HTML page (form, result, widgets)
├── public/style.css           # styles, animations, colour-coded results
├── public/script.js           # client-side validation, tips, confetti
└── tests/bmi.test.js          # unit + HTTP tests (node:test)
```

The code is split by responsibility: **routes** decide *which* function handles a URL, **controllers** handle the request and response, **utils** hold pure business logic with no Express code, and **views** produce the HTML.

---

## Step 1. Create a new Node.js project

I checked that Node.js and npm are installed, initialised the project with `npm init -y` and installed Express with `npm install express`. I then added `start` and `test` scripts to `package.json`.

![Step 1 - Create project](screenshots/00-setup.png)

## Step 2. Create an Express server

`server.js` imports the app and starts it on port 3000. The app itself lives in `app.js`, so the tests can start it on a random port without conflicts.

```js
const app = require('./app');
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`BMI Calculator is running at http://localhost:${PORT}`));
```

![Step 2 - Server running](screenshots/09-server-running.png)

## Step 3. Middleware and request parsing

In `app.js` I enabled the built-in body parser, so form fields sent with POST are available in `req.body`. I also serve the `public` folder for the CSS and client-side JS.

```js
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/', bmiRoutes);
```

Without `express.urlencoded()`, `req.body` would be `undefined` in the POST handler.

![Project structure](screenshots/10-project-structure.png)

## Step 4. BMI calculator endpoints

`routes/bmiRoutes.js` defines two routes:

| Method | URL | What it does |
|---|---|---|
| GET | `/` | Renders the HTML form |
| POST | `/calculate-bmi` | Reads `weight` (kg) and `height` (cm) from `req.body`, validates, converts cm to m, calculates and shows the result |

**GET /** shows the form:

![GET / - form](screenshots/01-form.png)

**Server-side validation** (`utils/bmi.js`): both values must be present, finite numbers and strictly greater than 0. If not, the server answers with status **400 Bad Request** and shows the errors on the page. For example, `weight=abc&height=0` is rejected:

![Server-side validation](screenshots/07-server-validation.png)

The same requests sent with `curl` (bypassing the browser completely):

![curl requests](screenshots/11-curl-requests.png)

## Step 5. Return the BMI result

The form asks for height in **centimeters**, because that is how people usually know their height. The formula needs meters, so the controller converts it first:

```js
const heightM = heightNum / 100; // 175 cm -> 1.75 m
const bmi = calculateBMI(weightNum, heightM);
```

Formula: **BMI = weight (kg) / height² (m)**. Example: 70 kg and 175 cm → 70 / (1.75 × 1.75) = **22.9**.

| Category | BMI range | Colour |
|---|---|---|
| Underweight | BMI < 18.5 | Blue |
| Normal weight | 18.5 ≤ BMI < 25 | Green |
| Overweight | 25 ≤ BMI < 30 | Yellow |
| Obese | BMI ≥ 30 | Red |

The assignment lists Normal as `< 24.9` and Overweight as `25 … < 29.9`, which leaves small gaps (for example BMI 24.95 or 29.95 would have no category). I closed them with the standard WHO limits 25 and 30, so every BMI value gets exactly one category.

| Underweight (50 kg, 180 cm) | Normal (70 kg, 175 cm) |
|---|---|
| ![Underweight](screenshots/02-underweight.png) | ![Normal](screenshots/03-normal.png) |
| **Overweight (85 kg, 175 cm)** | **Obese (110 kg, 175 cm)** |
| ![Overweight](screenshots/04-overweight.png) | ![Obese](screenshots/05-obese.png) |

## Step 6. User interface

- Two-column card layout (CSS Grid) with an animated gradient background, styled inputs with unit labels (kg, cm), a gradient button with hover effects.
- Responsive: on screens narrower than 760 px the layout becomes one column (media query).
- Colour-coded result block (blue / green / yellow / red) and a legend with all categories.
- Fun widgets next to the calculator:
  - **Buddy**: an animated emoji mascot with a message that depends on the category (for example 💪 "Great shape!" for Normal).
  - **BMI scale**: a coloured gauge; the server calculates where the pointer goes (BMI 10–40 → 0–100 %).
  - **Health tip**: a random tip on each button click.
  - **Confetti** 🎉 when the result is Normal weight.
- All animations are pure CSS/JS (no external GIFs or libraries), and they turn off for users who enable "reduce motion".
- Client-side validation (`public/script.js`): if a value is empty, zero or negative, the form is not sent and a red message is shown. The server still validates again, because client checks can be bypassed.

Client-side validation (weight = -5, height empty):

![Client-side validation](screenshots/06-client-validation.png)

Mobile view (390 px wide):

![Mobile view](screenshots/08-mobile.png)

## Testing

`npm test` runs the built-in Node.js test runner. It checks the formula, every category boundary, the validation rules, and the real HTTP routes (GET `/`, a valid POST and an invalid POST that must return 400).

![Tests](screenshots/12-tests.png)

---

## Summary of the work process

I started by setting up the project with npm and Express and a minimal server on port 3000. Then I enabled `express.urlencoded()` so the form data reaches `req.body`, and added the two routes. To keep the code organised, I moved the BMI logic into pure functions in `utils/bmi.js` and kept controllers small, which also made the logic easy to test. I added validation on both sides: in the browser for quick feedback and on the server for safety, returning 400 for bad input. User input is escaped before it is put back into the HTML to avoid XSS. Then I switched the height input to centimeters (more natural for users) and convert it to meters on the server. Finally I styled the page, added colour-coded results and small animated widgets, and wrote tests for the logic and the routes.

**What I learned:** how Express routing maps HTTP methods and URLs to handlers, why body-parsing middleware is needed for POST forms, the difference between client-side and server-side validation, and how splitting code into routes, controllers and utils makes it easier to read and test.
