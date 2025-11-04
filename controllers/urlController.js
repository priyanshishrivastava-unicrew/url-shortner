// Import required modules
const Url = require("../models/url");
const { nanoid } = require("nanoid");

// Base URL of our application (you can use .env later)
const BASE_URL = "http://localhost:5000/api/url";

// Controller function to shorten a long URL
const shortenUrl = async (req, res) => {
  try {
    const { longUrl } = req.body; // extract longUrl from user input

    // 1️⃣ Check if user has given a URL or not
    if (!longUrl) {
      return res.status(400).json({ message: "Please provide a valid URL" });
    }

    // 2️⃣ Check if the URL already exists in DB
    let existingUrl = await Url.findOne({ longUrl });
    if (existingUrl) {
      return res.json(existingUrl); // if already short, return it
    }

    // 3️⃣ Generate a unique short code
    const urlCode = nanoid(6); // 6 characters long (e.g., XyZ12a)

    // 4️⃣ Create the short URL using our BASE_URL
    const shortUrl = `${BASE_URL}/${urlCode}`;

    // 5️⃣ Create a new document (entry) in MongoDB
    const newUrl = new Url({
      longUrl,
      shortUrl,
      urlCode,
    });

    // 6️⃣ Save to MongoDB
    await newUrl.save();

    // 7️⃣ Return response
    res.status(201).json(newUrl);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Controller function to redirect using short URL
const redirectUrl = async (req, res) => {
  try {
    const { code } = req.params; // extract short code from URL

    // 1️⃣ Find the long URL associated with this code
    const urlData = await Url.findOne({ urlCode: code });

    // 2️⃣ If found, redirect to original URL
    if (urlData) {
      return res.redirect(urlData.longUrl);
    } else {
      return res.status(404).json({ message: "URL not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Export controller functions
module.exports = { shortenUrl, redirectUrl };
