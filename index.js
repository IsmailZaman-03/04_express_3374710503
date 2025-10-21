// Import Express
const express = require("express");

// Create the Express app
const app = express();

// Define port
const port = 8000;

// Home route
app.get("/", (req, res) => {
  res.send("<h1>Hello World! Welcome to my Express app</h1>");
});

// About route
app.get("/about", (req, res) => {
  res.send("<h1>This is the About page</h1>");
});

// Contact route
app.get("/contact", (req, res) => {
  res.send("<h1>Contact me — this is my email: izama003@campus.goldsmiths.ac.uk</h1>");
});

// Date and Time route
app.get("/datetime", (req, res) => {
  const now = new Date();
  const formatted = now.toLocaleString();
  res.send(`<h1>Current Date and Time</h1><p>${formatted}</p>`);
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on port ${port}...`);
});
