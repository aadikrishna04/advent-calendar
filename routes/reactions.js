const express = require("express");
const router = express.Router();

const Day = require("../models/Day.js");
const Reaction = require("../models/Reaction.js");
const { todayOf, previewQueryOf, isLocked } = require("../dates.js");

router.get("/", async (request, response) => {
   const reactions = await Reaction.find({}).sort({ day: 1, created: 1 });
   const days = await Day.find({});

   const giftOf = {};
   days.forEach(({ day, gift }) => giftOf[day] = gift);

   response.render("reactions", { reactions, giftOf, previewQuery: previewQueryOf(request.query.date) });
});

router.post("/:day", async (request, response) => {
   const day = Number(request.params.day);
   const entry = await Day.findOne({ day });

   if (!entry || isLocked(day, todayOf(request.query.date))) {
      response.status(400).send("That door is not open yet");
      return;
   }

   const { name, rating, again, comment } = request.body;
   try {
      await Reaction.create({ day, name, rating, again, comment });
   } catch (err) {
      response.status(400).send(`Could not save the reaction: ${err.message}`);
      return;
   }

   response.redirect(`/day/${day}${previewQueryOf(request.query.date)}`);
});

router.use((request, response) => {
   response.status(404).send("Resource Not Found (in reactions router)");
});

module.exports = router;
