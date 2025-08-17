// HINTS:
// 1. Import express and axios

// 2. Create an express app and set the port number.

// 3. Use the public folder for static files.

// 4. When the user goes to the home page it should render the index.ejs file.

// 5. Use axios to get a random secret and pass it to index.ejs to display the
// secret and the username of the secret.

// 6. Listen on your predefined port and start the server.
// index.js

// 1. Import express and axios
// index.js

// 1. Import express and axios
import express from "express";
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";

// For __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 2. Create express app & port
const app = express();
const port = 5000;

// 3. Use public folder for static files
app.use(express.static(path.join(__dirname, "public")));

// Set EJS as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// 4. Home route → render index.ejs with a random secret
app.get("/", async (req, res) => {
  try {
    const response = await axios.get("https://secrets-api.appbrewery.com/random");
    const { secret, username } = response.data;

    res.render("index.ejs", { secret, user: username });
  } catch (error) {
    console.error(error.message);
    res.render("index.ejs", { secret: "Error fetching secret", username: "N/A" });
  }
});

// 6. Start server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
