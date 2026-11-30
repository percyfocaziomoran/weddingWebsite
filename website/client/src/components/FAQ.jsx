//Percy

import { Link } from "react-router-dom";
import styles from "./FAQ.module.css";

const questions = [
  {
    question: "What should I wear?",
    answer: (
      <>
        <span className={styles.dressCode}>
          <strong className={styles.dressLabel}>
            Welcome party · 20 August
          </strong>
          Dressy Casual! Wear a dressy but comfortable outfit. Think blouses or
          button ups with nice pants, or a mid length dress.
        </span>
        <span className={styles.dressCode}>
          <strong className={styles.dressLabel}>Wedding · 21 August</strong>
          Formal Attire, but Colourful and Vibrant! Think suits, mid length to
          long dresses, and dressy jumpsuits. Please wear colours and we
          encourage you to wear fun pieces you wouldn&apos;t usually find.
        </span>
      </>
    ),
  },
  {
    question: "Can I bring a plus one?",
    answer:
      "Unless you have a plus one on your invitation, we have not booked them! If you have any questions about this or think it was a mistake, please contact Percy on WhatsApp or Signal (+353 087 486 1006) as soon as possible.",
  },
  {
    question: "Are kids welcome?",
    answer:
      "Kids are part of life! We welcome children to the wedding, but kindly request they leave the dance floor before 9pm, as our venue does not allow children past this point.",
  },
  {
    question: "Where should I stay?",
    answer:
      "The venue, Address Hotel, has some discounted hotel stays and would be the easiest place to stay! If this is out of your budget, we also recommend Premier Inn Cork City Centre.",
  },
  {
    question: "Is there parking or transport on the day?",
    answer:
      "There is parking available at our venue and across the street at Griffith College Cork.",
  },
  {
    question: "Should I rent a car?",
    answer: (
      <>
        If you can, we&apos;d recommend skipping the car! Cork city is very
        walkable, and our venue is only a short taxi ride from the train station
        and city centre. Buses also run straight from Cork Airport into the
        city, and parking at the venue is limited. You can find all the details
        on our <Link to="/travel">Travel page</Link>.
      </>
    ),
  },
  {
    question: "What is there to do in Cork?",
    answer: (
      <>
        Loads! Cork has amazing food, cosy pubs, history and gorgeous day trips
        along the coast. We&apos;ve put together our favourite spots, from the
        market where we had our first date to the garden where Percy proposed,
        in our <Link to="/visiting-cork">guide to visiting Cork</Link>. For help
        getting here and getting around, see our{" "}
        <Link to="/travel">Travel page</Link>.
      </>
    ),
  },
  {
    question: "Do you have a gift registry?",
    answer: (
      <>
        Your presence is the best gift! But if you&apos;d like to give
        something, we have a honeymoon fund instead of a registry. You can find
        all the details on our{" "}
        <Link to="/honeymoon-fund">Honeymoon Fund page</Link>.
      </>
    ),
  },
];

function FAQ() {
  return (
    <section className={styles.faq}>
      <h1>FAQ</h1>
      <p className={styles.intro}>A few common questions answered!</p>

      <div className={styles.list}>
        {questions.map((item, i) => (
          <details className={styles.item} key={i}>
            <summary className={styles.question}>{item.question}</summary>
            <p className={styles.answer}>{item.answer}</p>
          </details>
        ))}
      </div>
      <p className={styles.intro}>
        If this doesn't answer your question, email{" "}
        <Link to="mailto:elliottpercy2027@gmail.com">
          elliottpercy2027@gmail.com
        </Link>
      </p>
    </section>
  );
}

export default FAQ;
