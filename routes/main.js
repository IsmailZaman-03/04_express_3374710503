


// Create a new router
const express = require("express");
const router = express.Router();

// Handle the main routes

router.get("/", (req, res) => res.send("Hello World!")); 

router.get("/about", (req, res) => res.send ("<h1>This is the about page</h1>"));


router.get('/contact', (req, res) => res.send ('<h1>Contact me this is my email: izama003@campus.goldsmiths.ac.uk</h1>'))
// Route for showing the current date and time ("/datetime")
// When a user visits /datetime, this function runs
router.get("/date", (req, res) => {
      // Create a new Date object representing the current date and time
  const now = new Date();
   // Convert the date and time to a readable format
  const formatted = now.toLocaleString(); // shows both date & time
    // Send an HTML response that includes the current date and time
  res.send(`<h1>Current Date and Time</h1><p>${formatted}</p>`);
});
// Export the router object so index.js can access it
module.exports = router;
