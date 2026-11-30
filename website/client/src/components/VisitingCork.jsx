//Percy
//Our recommendations for guests spending some extra time in Cork.
//Edit the sections below. Add `ours: "..."` to a place to give it a little
//"Our pick" tag with a personal note.

import { Link } from "react-router-dom";
import FaqLink from "./FaqLink";
import styles from "./VisitingCork.module.css";

const sections = [
  {
    title: "See & do",
    places: [
      {
        name: "The English Market",
        text: "A covered food market trading since 1788, right in the city centre. Come hungry. Note it's closed on Sundays.",
      },
      {
        name: "Shandon Bells",
        text: "Climb the tower at St Anne's Church in Shandon and ring the bells yourself, then wander the old streets around it.",
      },
      {
        name: "Elizabeth Fort",
        text: "A star-shaped fort in the middle of the city, with some of the best views over Cork from its walls.",
      },
      {
        name: "Cork City Gaol",
        text: "A castle-like 19th-century prison, just outside the city centre, with eerie and fascinating tours.",
      },
    ],
  },
  {
    title: "Eat & drink",
    places: [
      {
        name: "Marina Market",
        ours: "Our first date!",
        text: "A huge indoor food hall packed with street-food stalls, open every day 8am to 8pm. It's also dog-friendly.",
      },
      {
        name: "Paradiso",
        text: "Cork's legendary vegetarian restaurant, open since 1993. Book ahead.",
      },
      {
        name: "Izz Café",
        text: "Warm, generous Palestinian food and coffee.",
      },
      {
        name: "Franciscan Well",
        text: "One of Cork's best-loved craft breweries, with a beer garden and wood-fired pizza.",
      },
      {
        name: "Sin É",
        text: "A cosy, old-school pub famous for its traditional Irish music sessions.",
      },
    ],
  },
  {
    title: "Queer Cork",
    places: [
      {
        name: "Wilde",
        ours: "We've been!",
        text: "Cork's late-night LGBTQ+ club on Oliver Plunkett Street, with drag, karaoke and DJs at the weekend.",
      },
      {
        name: "Atlas",
        text: "A drag-run queer bar on Marlboro Street, with regular shows and a friendly crowd.",
      },
    ],
  },
  {
    title: "Day trips",
    places: [
      {
        name: "Cobh & Spike Island",
        text: "A colourful harbour town a short train ride from Kent Station. From there, take the ferry to Spike Island, \"Ireland's Alcatraz\".",
      },
      {
        name: "Kinsale",
        text: "A pretty seaside town known for its food. Bus Éireann route 226 runs there from Kent Station via the airport.",
      },
      {
        name: "Lough Hyne",
        ours: "Where Eli proposed",
        text: "A saltwater lake in West Cork, near Skibbereen. Book a night kayaking tour with Atlantic Sea Kayaking: on a lucky night the water glows with bioluminescence. Spots fill up, so book early.",
      },
    ],
  },
];

function VisitingCork() {
  return (
    <section className={styles.cork}>
      <h1>Visiting Cork</h1>
      <p className={styles.intro}>
        Staying a few extra days? Here are some of our favourite things to
        see, eat and do in the Rebel County.
      </p>

      {sections.map((section) => (
        <div key={section.title} className={styles.section}>
          <h2 className={styles.sectionTitle}>{section.title}</h2>
          <div className={styles.grid}>
            {section.places.map((p) => (
              <div className={styles.card} key={p.name}>
                {p.ours && <span className={styles.ours}>{p.ours}</span>}
                <h3 className={styles.cardTitle}>{p.name}</h3>
                <p className={styles.cardText}>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      <FaqLink />

      <Link to="/travel" className={styles.back}>
        ← Back to Travel
      </Link>
    </section>
  );
}

export default VisitingCork;
