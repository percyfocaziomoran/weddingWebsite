//Anonymous page-visit counter.
//One document per page per day, holding just a count: no names, IPs or cookies.

const mongoose = require("mongoose");

const pageViewSchema = new mongoose.Schema({
  path: { type: String, required: true }, //e.g. "/our-story"
  day: { type: String, required: true }, //Irish date, "YYYY-MM-DD"
  count: { type: Number, default: 0 },
});

//Exactly one counter per page per day
pageViewSchema.index({ path: 1, day: 1 }, { unique: true });

module.exports = mongoose.model("PageView", pageViewSchema);
