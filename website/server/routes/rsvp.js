//Percy Focazio-Moran

const express = require("express");
const router = express.Router();
const Guest = require("../models/Guest");
const GuestList = require("../models/GuestList");
const escapeRegex = require("../utils/escapeRegex");
const requireAdmin = require("../utils/requireAdmin");
const sendEmail = require("../utils/sendEmail");

//"Yes"/"No" summary of one person's answers, e.g. "Welcome Party: yes · Wedding: no"
function personLine(p) {
  const yn = (b) => (b ? "yes" : "no");
  const diet = p.dietary ? ` · Dietary needs: ${p.dietary}` : "";
  return `- ${p.name}: Welcome Party (Fri 20 Aug): ${yn(p.welcomeParty)} · Wedding (Sat 21 Aug): ${yn(p.wedding)}${diet}`;
}

//Builds the confirmation email text/html from a saved guest document.
function buildConfirmation(guest) {
  const people = guest.people || [];
  const lines = guest.attending
    ? [
        `Hi ${guest.name},`,
        "",
        "Thank you for your RSVP to Elliott & Percy's wedding!",
        "",
        "Here's what you told us:",
        ...people.map(personLine),
        guest.dietary ? `Dietary needs: ${guest.dietary}` : null,
        "",
        "21 August 2027 — Cork, Ireland. We can't wait to see you!",
        "",
        "If you need to change anything, just RSVP again with the same email.",
      ]
    : [
        `Hi ${guest.name},`,
        "",
        "Thanks for letting us know you can't make it — we'll miss you!",
        "",
        "If your plans change, you can RSVP again with the same email.",
      ];
  const text = lines.filter((l) => l !== null).join("\n");
  const escapeHtml = (t) =>
    t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return {
    to: guest.email,
    subject: "Your wedding RSVP is confirmed",
    text,
    html: `<p>${escapeHtml(text).replace(/\n/g, "<br>")}</p>`,
  };
}

//Sends the guest their confirmation, and optionally notifies the couple.
//Fire-and-forget: a failed email must never break the RSVP itself.
function sendConfirmations(guest) {
  sendEmail(buildConfirmation(guest)).catch((e) =>
    console.error("Confirmation email failed:", e.message),
  );
  if (process.env.COUPLE_EMAIL) {
    sendEmail({
      to: process.env.COUPLE_EMAIL,
      subject: `New RSVP: ${guest.name}`,
      text: [
        `${guest.name} (${guest.email}) responded:`,
        ...(guest.people || []).map(personLine),
        guest.dietary ? `Dietary needs: ${guest.dietary}` : null,
      ]
        .filter((l) => l !== null)
        .join("\n"),
    }).catch((e) => console.error("Couple notification failed:", e.message));
  }
}

//Admin: list all RSVPs (protected by x-admin-secret header)
router.get("/", requireAdmin, async (req, res) => {
  try {
    const guests = await Guest.find().sort({ submittedAt: -1 });
    res.json(guests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Checks an RSVP against the guest's invite and turns it into what we save.
//Only these fields are accepted: email and people (each with name, welcomeParty,
//wedding and dietary). Throws a friendly
//error (err.status = 400) if something's wrong.
function buildRsvp(body, invite) {
  const fail = (msg) => {
    const err = new Error(msg);
    err.status = 400;
    throw err;
  };

  if (!Array.isArray(body.people)) fail("Please tell us who is coming.");

  //Rows left blank (no name) are spots on the invite nobody is using
  const people = body.people
    .map((p) => ({
      name: typeof p?.name === "string" ? p.name.trim() : "",
      welcomeParty: p?.welcomeParty,
      wedding: p?.wedding,
      dietary:
        typeof p?.dietary === "string" ? p.dietary.trim().slice(0, 300) : "",
    }))
    .filter((p) => p.name);

  if (people.length === 0) fail("Please enter at least one name.");
  if (people.length > invite.maxGuests) {
    fail(`Your invite allows up to ${invite.maxGuests} guest(s).`);
  }
  for (const p of people) {
    if (p.name.length > 100) fail("Please keep names under 100 characters.");
    if (typeof p.welcomeParty !== "boolean" || typeof p.wedding !== "boolean") {
      fail(`Please answer both questions for ${p.name}.`);
    }
  }

  const coming = people.filter((p) => p.welcomeParty || p.wedding);

  return {
    email: invite.email,
    name: people[0].name,
    people,
    attending: coming.length > 0,
    amountAttending: coming.length,
    dietary: "", //now stored per person (clears any old party-wide note)
    submittedAt: new Date(),
  };
}

//Saves an RSVP for this email: updates it if they've responded before,
//otherwise creates it. Guests can re-submit to change their answers.
async function saveRsvp(body, email) {
  const invite = await GuestList.findOne({ email });
  if (!invite) {
    const err = new Error("Email not found on guest list");
    err.status = 403;
    throw err;
  }
  const payload = buildRsvp(body, invite);
  const guest = await Guest.findOneAndUpdate({ email: invite.email }, payload, {
    new: true,
    upsert: true,
    runValidators: true,
    setDefaultsOnInsert: true,
  });
  sendConfirmations(guest); //email the guest (and couple) — non-blocking
  return guest;
}

router.post("/", async (req, res) => {
  try {
    const email =
      typeof req.body?.email === "string"
        ? req.body.email.toLowerCase().trim()
        : "";
    if (!email) return res.status(400).json({ error: "Please enter your email." });
    const guest = await saveRsvp(req.body, email);
    res.status(201).json({ message: "RSVP received!", guest });
  } catch (err) {
    res.status(err.status || 400).json({ error: err.message });
  }
});

//look up rsvp by email
router.post("/lookup", async (req, res) => {
  try {
    const { name, email } = req.body;
    const guest = await Guest.findOne({
      email: email.toLowerCase().trim(),
      name: { $regex: new RegExp(`^${escapeRegex(name.trim())}$`, "i") },
    });
    if (!guest) return res.status(404).json({ error: "RSVP not found" });
    res.json(guest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Admin: delete an RSVP (protected). Handy for removing test entries.
router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    const guest = await Guest.findByIdAndDelete(req.params.id);
    if (!guest) return res.status(404).json({ error: "RSVP not found" });
    res.json({ message: "RSVP deleted", id: req.params.id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//update an existing RSVP (same checks as a new one; the email can't change)
router.put("/:id", async (req, res) => {
  try {
    const existing = await Guest.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: "RSVP not found :( " });
    const guest = await saveRsvp(req.body, existing.email);
    res.json({ message: "RSVP updated :) ", guest });
  } catch (err) {
    res.status(err.status || 400).json({ error: err.message });
  }
});

module.exports = router;
