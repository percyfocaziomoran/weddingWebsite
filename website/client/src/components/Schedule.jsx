import styles from "./Schedule.module.css";
import AddToCalendar from "./AddToCalendar";

const sections = [
  { title: "Ceremony", info: "TBD" },
  { title: "Reception", info: "TBD" },
  { title: "Dress Code", info: "TBD" },
  { title: "Accommodation", info: "TBD" },
];

function Schedule() {
  const name = localStorage.getItem("rsvpName");

  return (
    <section className={styles.schedule}>
      {name && <p className={styles.eyebrow}>Welcome,</p>}
      <h1>{name || "Wedding Details"}</h1>
      <p className={styles.intro}>
        Here&apos;s everything you need to know for the big day.
      </p>

      <AddToCalendar />

      <div className={styles.grid}>
        {sections.map((section, i) => (
          <div className={styles.card} key={i}>
            <h2 className={styles.cardTitle}>{section.title}</h2>
            <p className={styles.cardInfo}>{section.info}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Schedule;
