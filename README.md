# Assignment 2: BMI Calculator

A Node.js and Express application that calculates BMI on the backend.

## Run the project

Open this folder in VS Code and run:

    npm install
    npm start

Open http://localhost:3000 in the browser. Stop the server with Ctrl+C.

## MVC structure

- models/bmi.js: calculation, validation and BMI categories (Model).
- views/index.html: HTML interface (View).
- public/style.css: original responsive design (View).
- public/script.js: sends requests using fetch and displays results.
- controllers/bmiController.js: handles requests and responses (Controller).
- routes/bmiRoutes.js: connects HTTP methods and paths to controller functions.
- server.js: creates the Express app, configures middleware and starts port 3000.
- bmi.test.js and server.test.js: unit and HTTP endpoint tests.

## HTTP routes

- GET /: reads the HTML file asynchronously and returns it with status 200.
- POST /calculate-bmi: receives weight in kg and height in meters, validates the input and returns BMI and category as JSON (200).
- Invalid or missing input: JSON error (400).
- Unknown routes: JSON error (404).
- Unexpected server or file-reading errors: 500.

## Async/await

The showForm controller uses await fs.readFile from node:fs/promises.
While the file is being read, Node.js can handle other requests.
A try/catch block handles file-reading errors.
The browser also uses async/await with fetch to receive the result without refreshing.

## Calculation

BMI = weight / (height * height). Categories are selected before rounding.
The result is displayed with two decimal places.
For example, 70 kg and 1.75 m returns 22.86, Normal weight.
These are adult screening categories, not a diagnosis.

## Tests

Run npm test after installing dependencies.
The unit tests check BMI values, category boundaries, rounding and invalid input.
The HTTP tests start a temporary server on a free port and check GET, POST,
static files, invalid input, malformed JSON and unknown routes.
