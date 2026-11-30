import { Link } from "react-router-dom";
import styles from "./Schedule.module.css";
import AddToCalendar from "./AddToCalendar";

const VENUE_MAP =
  "https://www.google.com/maps/search/?api=1&query=The+Address+Hotel+Cork&query_place_id=ChIJSyd2bQqQREgRadXbfNz8TDg";

//One entry per event. This list drives both the cards and their
//"Add to calendar" buttons, so each detail only needs entering once.
//  date:      "YYYY-MM-DD"
//  startTime / endTime: 24-hour Irish time, e.g. "19:00" and "23:30".
//             Leave "" until confirmed: the card says "To be confirmed" and
//             the calendar entry is all day. An end after midnight ("01:00")
//             is fine.
//  location:  shown on the card and used in the calendar entry
//  mapUrl:    optional; adds an "Open in Maps" link
const events = [
  {
    id: "welcome-party",
    title: "Welcome Party",
    calendarTitle: "Elliott & Percy's Welcome Party",
    date: "2027-08-20",
    startTime: "17:00",
    endTime: "20:00",
    location: "To be confirmed",
    mapUrl: "",
    attire:
      "Dressy Casual! Wear a dressy but comfortable outfit. Think blouses or button ups with nice pants, or a mid length dress.",
  },
  {
    id: "ceremony",
    title: "Ceremony",
    calendarTitle: "Elliott & Percy's Wedding Ceremony",
    date: "2027-08-21",
    startTime: "14:00",
    endTime: "15:00",
    location: "The Address Hotel Cork, Military Hill, St Luke's, Cork",
    mapUrl: VENUE_MAP,
    attire:
      "Formal Attire, but Colourful and Vibrant! Think suits, mid length to long dresses, and dressy jumpsuits. Please wear colours and we encourage you to wear fun pieces you wouldn't usually find.",
  },
  {
    id: "reception",
    title: "Reception",
    calendarTitle: "Elliott & Percy's Wedding Reception",
    date: "2027-08-21",
    startTime: "15:00",
    endTime: "23:59",
    location: "The Address Hotel Cork, Military Hill, St Luke's, Cork",
    mapUrl: VENUE_MAP,
    attire:
      "Same as the ceremony. Feel free to bring a change of shoes if you want to dance all night!",
  },
];

const SITE = "elliottandpercy.netlify.app/schedule";

//"2027-08-20" -> { day: "20", month: "Aug", weekday: "Friday", long: "August" }
function dateParts(date) {
  const d = new Date(`${date}T12:00:00Z`);
  const fmt = (opts) =>
    d.toLocaleDateString("en-IE", { timeZone: "UTC", ...opts });
  return {
    day: String(d.getUTCDate()),
    month: fmt({ month: "short" }),
    long: fmt({ month: "long" }),
    weekday: fmt({ weekday: "long" }),
  };
}

//"19:00" -> "7:00pm"
function prettyTime(t) {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")}${h < 12 ? "am" : "pm"}`;
}

function timeText(event) {
  if (event.startTime && event.endTime)
    return `${prettyTime(event.startTime)} – ${prettyTime(event.endTime)} (Irish time)`;
  if (event.startTime)
    return `From ${prettyTime(event.startTime)} (Irish time)`;
  return "To be confirmed";
}

//What gets saved into the guest's calendar for an event
function calendarEntry(event) {
  const confirmed = !event.location.startsWith("To be");
  return {
    ...event,
    location: confirmed ? event.location : "Cork, Ireland",
    description: `${event.title} for Elliott & Percy's wedding! Details: ${SITE}`,
  };
}

//Small line icons for each detail
const icons = {
  location: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  time: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  attire: (
    <path d="M12 6a2 2 0 1 1 2 2c-1 0-2 .7-2 1.7V10l8.3 5.6c.9.6.5 2-.6 2H4.3c-1.1 0-1.5-1.4-.6-2L12 10" />
  ),
};

function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

function Schedule() {
  const name = localStorage.getItem("rsvpName");

  return (
    <section className={styles.schedule}>
      {name && <p className={styles.eyebrow}>Welcome,</p>}
      <h1>{name || "Wedding Details"}</h1>
      <p className={styles.intro}>
        Here&apos;s everything you need to know for the big day.
      </p>

      <ol className={styles.events}>
        {events.map((event) => {
          const d = dateParts(event.date);
          return (
            <li className={styles.event} key={event.id}>
              {/* Tear-off calendar date */}
              <div className={styles.date} aria-hidden="true">
                <span className={styles.month}>{d.month}</span>
                <span className={styles.day}>{d.day}</span>
              </div>

              <div className={styles.eventBody}>
                <p className={styles.weekday}>
                  {d.weekday} {d.day} {d.long}
                </p>
                <h2 className={styles.eventTitle}>{event.title}</h2>

                <dl className={styles.details}>
                  <div className={styles.row}>
                    <dt>
                      <Icon name="location" />
                      <span>Location</span>
                    </dt>
                    <dd>
                      {event.location}
                      {event.mapUrl && (
                        <>
                          {" "}
                          <a
                            href={event.mapUrl}
                            target="_blank"
                            rel="noreferrer"
                            className={styles.mapLink}
                          >
                            Open in Maps
                          </a>
                        </>
                      )}
                    </dd>
                  </div>
                  <div className={styles.row}>
                    <dt>
                      <Icon name="time" />
                      <span>Time</span>
                    </dt>
                    <dd>{timeText(event)}</dd>
                  </div>
                  <div className={styles.row}>
                    <dt>
                      <Icon name="attire" />
                      <span>Attire</span>
                    </dt>
                    <dd>{event.attire}</dd>
                  </div>
                </dl>

                <AddToCalendar event={calendarEntry(event)} />
              </div>
            </li>
          );
        })}
      </ol>

      <p className={styles.footnote}>
        Looking for somewhere to stay or how to get here? See our{" "}
        <Link to="/travel">Travel page</Link>.
      </p>
    </section>
  );
}

export default Schedule;
