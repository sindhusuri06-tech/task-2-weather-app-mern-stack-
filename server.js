const express = require("express");
const axios = require("axios");

const app = express();

const API_KEY = "YOUR_API_KEY";

app.use(express.static("public"));

app.get("/weather/:city", async (req, res) => {
  try {
    const city = req.params.city;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await axios.get(url);

    res.json(response.data);
  } catch (error) {
    res.json({ error: "City not found" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
