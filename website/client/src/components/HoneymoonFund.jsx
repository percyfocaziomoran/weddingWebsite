import styles from "./HoneymoonFund.module.css";

//Each gift links straight to a Stripe Payment Link (Dashboard -> Payment Links
//-> "+ New"), so card details are entered on Stripe's own secure checkout and
//never touch this site. Replace the placeholder "link" values below with the
//real URLs once they're created (they look like https://buy.stripe.com/xxxxx),
//and edit the title/price/description for whatever you're saving up for.
const gifts = [
  {
    title: "Dinner Under the Stars",
    price: "€60",
    description: "A romantic dinner out on our honeymoon.",
    link: "https://buy.stripe.com/REPLACE_ME_1",
  },
  {
    title: "Sunset Sail",
    price: "€120",
    description: "An evening boat trip to watch the sunset.",
    link: "https://buy.stripe.com/REPLACE_ME_2",
  },
  {
    title: "Airport Transfers",
    price: "€40",
    description: "Getting us to and from the airport in style.",
    link: "https://buy.stripe.com/REPLACE_ME_3",
  },
  {
    title: "General Fund!",
    price: "Any amount",
    description: "Can't decide? Contribute whatever feels right.",
    link: "https://buy.stripe.com/REPLACE_ME_4",
  },
];

function HoneymoonFund() {
  return (
    <section className={styles.fund}>
      <h1>Honeymoon Fund</h1>
      <p className={styles.intro}>
        Your presence is the only gift we need, but if you&apos;d like to help
        send us off on our honeymoon, here are a few ways to contribute.
        You&apos;ll be taken to Stripe&apos;s secure checkout to complete your
        gift.
      </p>

      <div className={styles.grid}>
        {gifts.map((gift, i) => (
          <div className={styles.card} key={i}>
            <h2 className={styles.cardTitle}>{gift.title}</h2>
            <p className={styles.cardPrice}>{gift.price}</p>
            <p className={styles.cardDescription}>{gift.description}</p>
            <a
              className={styles.button}
              href={gift.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Gift this
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HoneymoonFund;
