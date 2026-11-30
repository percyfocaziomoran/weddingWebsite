//Seeds the guest list into MongoDB.
//
//The real names and emails live in server/guestList.json, which is listed in
//.gitignore so it never gets pushed. A safe template with fake data is kept in
//server/guestList.example.json.
//
//Usage:
//   node server/seedGuestList.js
//
//To set up on a new computer: copy guestList.example.json to guestList.json
//and fill in the real guests.
require("dotenv").config({ path: __dirname + "/.env" });
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const GuestList = require("./models/GuestList");

const GUEST_FILE = path.join(__dirname, "guestList.json");

function loadGuests() {
  if (!fs.existsSync(GUEST_FILE)) {
    console.error(
      "No server/guestList.json found.\n" +
        "Copy server/guestList.example.json to server/guestList.json and add your guests.",
    );
    process.exit(1);
  }
  const guests = JSON.parse(fs.readFileSync(GUEST_FILE, "utf8"));
  if (!Array.isArray(guests) || guests.length === 0) {
    console.error("server/guestList.json should be a non-empty list of guests.");
    process.exit(1);
  }
  for (const g of guests) {
    if (!g.name || !g.email) {
      console.error("Every guest needs a name and an email:", g);
      process.exit(1);
    }
  }
  return guests;
}

(async () => {
  const guests = loadGuests();
  await mongoose.connect(process.env.MONGODB_URI);
  await GuestList.deleteMany({});
  await GuestList.insertMany(guests);
  console.log(`Seeded ${guests.length} guests`);
  await mongoose.disconnect();
})();
