//Percy

import styles from "./FAQ.module.css";

const questions = [
  {
    question: "What should I wear?",
    answer:
      "Our guest dress code is Colourful and Vibrant! Please wear colours and we encourage you to wear fun pieces you wouldn't usually find.",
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
      "The venue, Address Hotel, has some discounted hotel stays and would be the easiest place to stay! If this is out of your budget, we also recommend Premier Inn Cork City Centre. Any questions -- contact Percy on Signal or WhatsApp (+353 087 486 1006)",
  },
  {
    question: "Is there parking or transport on the day?",
    answer:
      "There is parking available at our venue and across the street at Griffith College Cork.",
  },
  {
    question: "Do you have any gift registry?",
    answer: "More information available on our gift registry page!",
  },
];

function FAQ() {
  return (
    <section className={styles.faq}>
      <h1>FAQ</h1>
      <p className={styles.intro}>
        A few answers ahead of time — more to come as we nail down the details!
      </p>

      <div className={styles.list}>
        {questions.map((item, i) => (
          <details className={styles.item} key={i}>
            <summary className={styles.question}>{item.question}</summary>
            <p className={styles.answer}>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
