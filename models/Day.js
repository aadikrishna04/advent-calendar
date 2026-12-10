const mongoose = require("mongoose");

const daysSchema = new mongoose.Schema({
   day: {
      type: Number,
      required: true,
      unique: true
   },
   region: {
      type: String,
      required: true
   },
   gift: {
      type: String,
      required: true
   },
   place: {
      type: String,
      required: true
   },
   line: {
      type: String,
      required: true
   }
});

const Day = mongoose.model("Day", daysSchema);
module.exports = Day;
