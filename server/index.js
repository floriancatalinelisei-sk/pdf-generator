require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");
const template = require("./src/template");

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

app.post("/", (req, res) => {
  const { name, receiptId, price1, price2 } = req.body;

  const options = {
    method: "POST",
    url: "https://api.pdfendpoint.com/v1/convert",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer pdfe_live_${process.env.API_KEY}`,
    },
    data: JSON.stringify({
      html: template({ name, receiptId, price1, price2 }),
      "margin-top": "1cm",
      "margin-bottom": "1cm",
      "margin-right": "1cm",
      "margin-left": "1cm",
      no_backgrounds: true,
    }),
  };

  axios
    .request(options)
    .then(({ data }) => data)
    .catch((error) => console.log(error));
});

app.get("/", (req, res) => {
  res.send("Server running");
});

app.listen(port, () => console.log(`Server running on port ${port}`));
