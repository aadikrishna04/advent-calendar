"use strict";

const path = require("path");
require("dotenv").config({
   path: path.resolve(__dirname, "credentialsDontPost/.env"),
});

const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const { loadForecasts } = require("./apis.js");

const portNumber = process.env.PORT ?? 3000;

const calendar = require("./routes/calendar");
const reactions = require("./routes/reactions");
const api = require("./routes/api");

app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "templates"));

app.use(bodyParser.urlencoded({ extended: false }));

app.use(express.static(path.resolve(__dirname, "public")));

app.use("/reactions", reactions);
app.use("/api", api);

app.use("/", calendar);

(async () => {
   try {
      await mongoose.connect(process.env.MONGO_CONNECTION_STRING);
      loadForecasts();
      app.listen(portNumber);
      console.log(`Server listening at http://localhost:${portNumber}`);
   } catch (err) {
      console.error(err);
   }
})();
