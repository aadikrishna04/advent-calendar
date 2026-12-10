const mongoose = require("mongoose");

const reactionsSchema = new mongoose.Schema({
   day: {
      type: Number,
      required: true
   },
   name: {
      type: String,
      required: true
   },
   rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
   },
   again: {
      type: String,
      default: "maybe"
   },
   comment: {
      type: String,
      default: ""
   },
   created: {
      type: Date,
      default: () => Date.now(),
      immutable: true
   }
});

const Reaction = mongoose.model("Reaction", reactionsSchema);
module.exports = Reaction;
