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
//
//Safety: the file is checked first (names, emails, duplicate emails, maxGuests)
//and nothing in the database changes if there's a problem. If loading the new
//list still fails, the previous list is put back.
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
  const seen = new Map(); //email -> name of the first guest using it
  const problems = [];
  for (const g of guests) {
    if (!g.name || !g.email) {
      problems.push(`Missing a name or email: ${JSON.stringify(g)}`);
      continue;
    }
    const email = String(g.email).toLowerCase().trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      problems.push(`"${g.email}" (${g.name}) doesn't look like an email address`);
    }
    if (seen.has(email)) {
      problems.push(
        `${email} is used twice: by ${seen.get(email)} and by ${g.name}`,
      );
    } else {
      seen.set(email, g.name);
    }
    if (
      g.maxGuests !== undefined &&
      (!Number.isInteger(g.maxGuests) || g.maxGuests < 1)
    ) {
      problems.push(
        `${g.name}'s maxGuests should be a whole number of 1 or more (it's ${JSON.stringify(g.maxGuests)})`,
      );
    }
  }
  if (problems.length) {
    console.error("Nothing was changed. Please fix server/guestList.json:\n");
    for (const p of problems) console.error("  - " + p);
    console.error("");
    process.exit(1);
  }
  return guests;
}

(async () => {
  const guests = loadGuests(); //checks the file before touching the database
  await mongoose.connect(process.env.MONGODB_URI);

  //Keep a copy of the current list, so it can be put back if anything fails
  const previous = await GuestList.find({}, { _id: 0, __v: 0 }).lean();

  try {
    await GuestList.deleteMany({});
    await GuestList.insertMany(guests);
    console.log(`Seeded ${guests.length} guests`);
  } catch (err) {
    console.error(`Seeding failed: ${err.message}`);
    await GuestList.deleteMany({});
    if (previous.length) await GuestList.insertMany(previous);
    console.error(
      `Your previous guest list (${previous.length} guests) has been put back. Nothing was lost.`,
    );
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})().catch(async (err) => {
  //e.g. the database couldn't be reached: the list was never touched
  console.error(`Couldn't seed the guest list: ${err.message}`);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
