require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT;
app.get("/", (req, res) => {
  res.send("Hello World");
});
app.get("/login", (req, res) => {
  res.send("<h1>Please login account</h1>");
});
app.get("/youtube", (req, res) => {
  res.send("<h2>My youtube channel</h2>");
});
app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});
