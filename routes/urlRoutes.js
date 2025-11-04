// Import required modules
const express = require("express");
const router = express.Router();
const { shortenUrl, redirectUrl } = require("../controllers/urlController");

// Import controller functions

// @route   POST /api/url/shorten
// @desc    Shorten a long URL
router.post("/shorten", shortenUrl);

// @route   GET /api/url/:code
// @desc    Redirect to the original long URL
router.get("/:code", redirectUrl);

// Export router to use in server.js
module.exports = router;
