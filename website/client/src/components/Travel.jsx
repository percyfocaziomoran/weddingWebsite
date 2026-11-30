//Percy
//Travel page: how to get to Cork and the venue, and where to stay.
//Edit the arrays below to change the wording.

import { Link } from "react-router-dom";
import FaqLink from "./FaqLink";
import styles from "./Travel.module.css";

const VENUE = {
  name: "The Address Cork",
  address: "Military Hill, St Luke's, Cork, T23 T292",
  //Opens The Address Hotel Cork's own Google Maps listing (by its place ID)
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Address+Hotel+Cork&query_place_id=ChIJSyd2bQqQREgRadXbfNz8TDg",
};

//Small line icons for each way of getting here
const icons = {
  plane: (
    <path d="M2 16l8-3 3-9 2 1-1 7 6-2 2-3 2 1-2 5-15 5zM3 21h18" />
  ),
  coach: (
    <>
      <rect x="4" y="3" width="16" height="15" rx="3" />
      <path d="M4 11h16M8 18v3M16 18v3" />
      <circle cx="8" cy="14.5" r="1" />
      <circle cx="16" cy="14.5" r="1" />
    </>
  ),
  train: (
    <>
      <rect x="5" y="3" width="14" height="14" rx="3" />
      <path d="M5 10h14M8 21l2-4M16 21l-2-4" />
      <circle cx="9" cy="13.5" r="1" />
      <circle cx="15" cy="13.5" r="1" />
    </>
  ),
  car: (
    <>
      <path d="M3 16v-4l2-5h14l2 5v4z" />
      <path d="M3 12h18" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </>
  ),
};

const routes = [
  {
    icon: "plane",
    title: "Flying into Cork",
    text: "Cork Airport is about 20 minutes from the venue by car. Taxis wait outside arrivals, or Bus Éireann routes 225 and 226 run to the city centre and Kent Station.",
  },
  {
    icon: "coach",
    title: "Flying into Dublin",
    text: "Coaches run directly from Dublin Airport to Cork city. Or take the train from Dublin Heuston to Cork Kent, which takes roughly 2½ hours and runs about every hour.",
  },
  {
    icon: "train",
    title: "By train",
    text: "Kent Station is about a 10-minute walk from the venue, but it's up a very steep hill! If you have luggage, we'd recommend a short taxi.",
  },
  {
    icon: "car",
    title: "By car",
    text: "There's parking at the venue, and more across the street at Griffith College Cork.",
  },
];

const stays = [
  {
    name: "The Address Cork",
    note: "Our venue",
    text: "The easiest option! The hotel has some discounted rooms for our guests.",
  },
  {
    name: "Premier Inn Cork City Centre",
    note: "Budget-friendly",
    text: "A good option if the venue is outside your budget.",
  },
];

function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

function Travel() {
  return (
    <section className={styles.travel}>
      <h1>Travel</h1>
      <p className={styles.intro}>
        Everything you need to get to Cork for 21 August 2027.
      </p>

      {/* Venue, styled like a luggage tag */}
      <div className={styles.venue}>
        <span className={styles.venueLabel}>The venue</span>
        <h2 className={styles.venueName}>{VENUE.name}</h2>
        <p className={styles.venueAddress}>{VENUE.address}</p>
        <a
          className={styles.mapButton}
          href={VENUE.mapUrl}
          target="_blank"
          rel="noreferrer"
        >
          Open in Maps
        </a>
      </div>

      <h2 className={styles.sectionTitle}>Getting here</h2>
      <div className={styles.grid}>
        {routes.map((r) => (
          <div className={styles.card} key={r.title}>
            <span className={styles.icon}>
              <Icon name={r.icon} />
            </span>
            <div>
              <h3 className={styles.cardTitle}>{r.title}</h3>
              <p className={styles.cardText}>{r.text}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className={styles.sectionTitle}>Where to stay</h2>
      <div className={styles.stays}>
        {stays.map((s) => (
          <div className={styles.stay} key={s.name}>
            <span className={styles.stayNote}>{s.note}</span>
            <h3 className={styles.cardTitle}>{s.name}</h3>
            <p className={styles.cardText}>{s.text}</p>
          </div>
        ))}
      </div>

      <p className={styles.help}>
        Any questions about getting here? Message Percy on WhatsApp or Signal
        at <a href="tel:+353874861006">+353 087 486 1006</a>.
      </p>

      {/* On to our Cork recommendations */}
      <Link to="/visiting-cork" className={styles.next}>
        <span className={styles.nextKicker}>Staying a little longer?</span>
        <span className={styles.nextTitle}>
          Our tips for visiting Cork <span aria-hidden="true">→</span>
        </span>
      </Link>

      <FaqLink />
    </section>
  );
}

export default Travel;
