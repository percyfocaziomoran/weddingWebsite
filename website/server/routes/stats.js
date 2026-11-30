//Anonymous page-visit statistics.
//  POST /api/stats/view  { path }  -> counts one visit (public, no personal data)
//  GET  /api/stats                 -> totals for the admin page (password protected)

const express = require("express");
const router = express.Router();
const PageView = require("../models/PageView");
const requireAdmin = require("../utils/requireAdmin");

//Only these pages are counted (anything else is ignored), with friendly names
//for the admin page. Add a line here when you add a new page to the site.
const PAGES = {
  "/": "Home",
  "/our-story": "Our Story",
  "/schedule": "Schedule",
  "/rsvp": "RSVP",
  "/travel": "Travel",
  "/visiting-cork": "Visiting Cork",
  "/faq": "FAQ",
  "/honeymoon-fund": "Honeymoon Fund",
  "/photogallery": "Photo Gallery",
  "/dogs": "Our Dogs",
};

//Today's date in Ireland as "YYYY-MM-DD"
function irishDay(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Dublin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

//"YYYY-MM-DD" n days before the given one
function daysBefore(day, n) {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString().slice(0, 10);
}

//Light flood protection: stop counting after 2,000 visits in one minute
//across the whole site. That's far more than all your guests opening every
//page at once, but stops a runaway script filling the database. No addresses
//or other details are looked at or stored.
const MAX_PER_MINUTE = 2000;
let thisMinute = 0;
setInterval(() => (thisMinute = 0), 60 * 1000).unref();
function tooMany() {
  thisMinute += 1;
  return thisMinute > MAX_PER_MINUTE;
}

//Count a visit. Always answers 204 so a hiccup here never affects the website.
router.post("/view", async (req, res) => {
  res.status(204).end();
  try {
    const path = typeof req.body?.path === "string" ? req.body.path : "";
    if (!PAGES[path] || tooMany()) return;
    await PageView.updateOne(
      { path, day: irishDay() },
      { $inc: { count: 1 } },
      { upsert: true },
    );
  } catch (err) {
    console.error("Page view not recorded:", err.message);
  }
});

//Admin: totals per page and per day
router.get("/", requireAdmin, async (req, res) => {
  try {
    const today = irishDay();
    const weekStart = daysBefore(today, 6); //last 7 days including today
    const monthStart = daysBefore(today, 29); //last 30 days including today

    const rows = await PageView.find({}, { _id: 0, path: 1, day: 1, count: 1 });

    const byPage = Object.entries(PAGES).map(([path, label]) => ({
      path,
      label,
      total: 0,
      last7: 0,
    }));
    const pageIndex = Object.fromEntries(byPage.map((p, i) => [p.path, i]));

    //Empty bucket for every one of the last 30 days, so quiet days show as 0
    const daily = [];
    for (let i = 29; i >= 0; i--) daily.push({ day: daysBefore(today, i), count: 0 });
    const dayIndex = Object.fromEntries(daily.map((d, i) => [d.day, i]));

    let total = 0;
    let last7 = 0;
    let todayCount = 0;
    for (const { path, day, count } of rows) {
      total += count;
      if (day >= weekStart) last7 += count;
      if (day === today) todayCount += count;
      if (path in pageIndex) {
        byPage[pageIndex[path]].total += count;
        if (day >= weekStart) byPage[pageIndex[path]].last7 += count;
      }
      if (day >= monthStart && day in dayIndex) daily[dayIndex[day]].count += count;
    }

    byPage.sort((a, b) => b.total - a.total);
    res.json({ total, last7, today: todayCount, byPage, daily });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
