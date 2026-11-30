//Percy Focazio-Moran

const mongoose = require("mongoose");

const guestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  //One entry per person on the invite who was named in the RSVP
  people: [
    {
      _id: false,
      name: { type: String, required: true, trim: true, maxlength: 100 },
      welcomeParty: { type: Boolean, required: true },
      wedding: { type: Boolean, required: true },
      dietary: { type: String, default: "", trim: true, maxlength: 300 },
    },
  ],
  //Worked out from `people` by the server (kept for older RSVPs too):
  //attending = anyone is coming to anything; amountAttending = how many people
  attending: { type: Boolean, required: true },
  amountAttending: { type: Number, min: 0, default: 1 },
  //Older RSVPs had one dietary box for the whole party; new ones are per person
  dietary: { type: String, default: "" },
  submittedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Guest", guestSchema);
