//Percy
//"Add to calendar" buttons for one event.
//- "Apple / Outlook" downloads an .ics file, which works in most calendar apps.
//- "Google Calendar" opens a prefilled event in the browser.
//
//Pass an event like:
//  {
//    id: "welcome-party",          //unique, used for the calendar entry and file name
//    title: "Welcome Party",        //short name, used in the button labels
//    calendarTitle: "Elliott & Percy's Welcome Party",
//    date: "2027-08-20",
//    startTime: "19:00",            //optional, 24-hour Irish time. Leave "" for all day
//    endTime: "23:00",              //optional
//    location: "Cork, Ireland",
//    description: "...",
//  }

import styles from "./AddToCalendar.module.css";

//Irish time in August is UTC+1 (Irish Summer Time). Calendar apps convert
//from UTC to each guest's own time zone, so guests abroad see the right time.
const IRISH_SUMMER_OFFSET_HOURS = 1;

const pad = (n) => String(n).padStart(2, "0");

//"2027-08-20" -> "20270820"
const ymd = (date) => date.replaceAll("-", "");

//Day after a "YYYY-MM-DD" date, as YYYYMMDD (all-day end dates are exclusive)
function nextDay(date) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;
}

//Irish local "YYYY-MM-DD" + "HH:MM" -> UTC "YYYYMMDDTHHMMSSZ"
//addDays lets an end time after midnight fall on the next day.
function toUtc(date, time, addDays = 0) {
  const [h, m] = time.split(":").map(Number);
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + addDays);
  d.setUTCHours(h - IRISH_SUMMER_OFFSET_HOURS, m);
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`
  );
}

//Start/end in calendar format: timed if both times are set, otherwise all day
function eventDates(event) {
  if (event.startTime && event.endTime) {
    //e.g. 19:00 to 01:00 means the party ends after midnight
    const endsNextDay = event.endTime <= event.startTime;
    return {
      timed: true,
      start: toUtc(event.date, event.startTime),
      end: toUtc(event.date, event.endTime, endsNextDay ? 1 : 0),
    };
  }
  return { timed: false, start: ymd(event.date), end: nextDay(event.date) };
}

//Commas, semicolons and backslashes must be escaped inside .ics text
const icsText = (s) =>
  String(s || "")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");

function icsContent(event) {
  const { timed, start, end } = eventDates(event);
  const stamp =
    new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Elliott and Percy//Wedding//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${event.id}-2027@focazio-moran.com`,
    `DTSTAMP:${stamp}`,
    timed ? `DTSTART:${start}` : `DTSTART;VALUE=DATE:${start}`,
    timed ? `DTEND:${end}` : `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${icsText(event.calendarTitle || event.title)}`,
    `LOCATION:${icsText(event.location)}`,
    `DESCRIPTION:${icsText(event.description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

function downloadIcs(event) {
  //Turn the text into a downloadable file and click a temporary link
  const blob = new Blob([icsContent(event)], { type: "text/calendar" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `elliott-and-percy-${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function googleUrl(event) {
  const { start, end } = eventDates(event);
  return (
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(event.calendarTitle || event.title)}` +
    `&dates=${start}/${end}` +
    `&location=${encodeURIComponent(event.location || "")}` +
    `&details=${encodeURIComponent(event.description || "")}`
  );
}

function AddToCalendar({ event }) {
  return (
    <div className={styles.row}>
      <span className={styles.label}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
          <path d="M3.5 10h17M8 3v4M16 3v4M12 13v4M10 15h4" />
        </svg>
        Add to calendar
      </span>
      <span className={styles.buttons}>
        <button
          type="button"
          className={styles.button}
          onClick={() => downloadIcs(event)}
          aria-label={`Add ${event.title} to Apple or Outlook calendar`}
        >
          Apple / Outlook
        </button>
        <a
          className={styles.button}
          href={googleUrl(event)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Add ${event.title} to Google Calendar`}
        >
          Google
        </a>
      </span>
    </div>
  );
}

export default AddToCalendar;
