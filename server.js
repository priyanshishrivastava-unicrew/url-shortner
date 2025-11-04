// Import required packages
// Import required modules
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Import Routes
const urlRoutes = require("./routes/urlRoutes");

// Initialize express app
const app = express();

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Middleware to parse JSON data
app.use(express.json());

// Use Routes
app.use("/api/url", urlRoutes);

// Default route (for testing)
app.get("/", (req, res) => {
  res.send("Welcome to the URL Shortener API 🚀");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
