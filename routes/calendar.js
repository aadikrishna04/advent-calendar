const express = require("express");
const router = express.Router();

const Day = require("../models/Day.js");
const Reaction = require("../models/Reaction.js");
const { REGIONS, getJoke, getWeather } = require("../apis.js");
const { dateOf, todayOf, previewQueryOf, isLocked, daysUntil, secondsUntil, weekdayOf, photoOf } = require("../dates.js");

router.get("/", async (request, response) => {
   const preview = request.query.date;
   const today = todayOf(preview);
   const days = await Day.find({}).sort({ day: 1 });

   const doors = days.map(({ day, region }) => ({
      day,
      region,
      weekday: weekdayOf(day).slice(0, 3),
      tilt: ((day * 37) % 7) - 3,
      photo: photoOf(day),
      isToday: dateOf(day) === today,
      locked: isLocked(day, today),
      daysLeft: daysUntil(day, today),
      secondsLeft: secondsUntil(day, preview)
   }));

   const sections = Object.entries(REGIONS).map(([region, { name }]) => {
      const regionDoors = doors.filter(door => door.region === region);
      const first = regionDoors[0]?.day;
      const last = regionDoors.at(-1)?.day;
      return { name, range: `Dec ${first} – ${last}`, doors: regionDoors };
   });

   response.render("index", { sections, previewQuery: previewQueryOf(preview) });
});

router.get("/day/:day", async (request, response) => {
   const preview = request.query.date;
   const today = todayOf(preview);
   const entry = await Day.findOne({ day: Number(request.params.day) });

   if (!entry) {
      response.status(404).send("There is no door for that day");
      return;
   }

   const variables = { entry, weekday: weekdayOf(entry.day), previewQuery: previewQueryOf(preview) };

   if (isLocked(entry.day, today)) {
      variables.daysLeft = daysUntil(entry.day, today);
      variables.secondsLeft = secondsUntil(entry.day, preview);
      variables.joke = await getJoke();
      response.render("locked", variables);
   } else {
      variables.photo = photoOf(entry.day);
      variables.weather = await getWeather(entry.region, dateOf(entry.day));
      variables.reactions = await Reaction.find({ day: entry.day }).sort({ created: -1 });
      response.render("day", variables);
   }
});

router.use((request, response) => {
   response.status(404).send("Resource Not Found (in calendar router)");
});

module.exports = router;
