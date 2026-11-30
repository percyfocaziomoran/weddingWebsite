//Percy
//A welcome letter from us to our guests, shown under the opening book on the home page.
//Edit the wording in the paragraphs below. Wrap a phrase in <em> to give it a
//handwritten flourish.

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import FaqLink from "./FaqLink";
import styles from "./WelcomeLetter.module.css";

function WelcomeLetter() {
  const letterRef = useRef(null);
  const [shown, setShown] = useState(false);

  //Gently slide the letter into place the first time it scrolls into view
  useEffect(() => {
    const el = letterRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className={styles.table} aria-labelledby="welcome-letter-heading">
      <div
        ref={letterRef}
        className={`${styles.stack} ${shown ? styles.shown : ""}`}
      >
        <article className={styles.letter}>
          {/* Wax seal pressed into the top of the page */}
          <div className={styles.seal} aria-hidden="true">
            <span>E&amp;P</span>
          </div>

          <h2 id="welcome-letter-heading" className={styles.greeting}>
            Dear friends &amp; family,
          </h2>

          <div className={styles.body}>
            <p>
              We are so glad you found your way here. If you&apos;re reading
              this, it means you&apos;re one of the people who has made our
              story what it is, and we couldn&apos;t imagine taking this next
              step without you.
            </p>
            <p>
              On <strong>21 August 2027</strong> we&apos;re getting married!! We
              want you there with us dancing the night away to the eclectic mix
              of music we love: from 80s to CMAT's most recent hit.
            </p>
            <p>
              This website should hold just about anything you need to know. Our
              story, information about the day (schedule appears after RSVPing),
              and most importantly, information about our dogs: Hazelnut, Fudge,
              and Potato. They even have <Link to="/dogs">their own page</Link>.
            </p>
            <p>
              Please RSVP as soon as possible so we can ensure you have a slice
              of cake! If you&apos;re making a trip of it, we&apos;ve gathered
              some of our favourite spots in our{" "}
              <Link to="/visiting-cork">guide to visiting Cork</Link>, some of
              which we might be at!
            </p>
            <p>We can&apos;t wait to celebrate with you.</p>
          </div>

          <p className={styles.closing}>With all our love,</p>
          <p className={styles.signature}>
            Elliott <span className={styles.amp}>&amp;</span> Percy
          </p>

          <div className={styles.actions}>
            <Link to="/rsvp" className={styles.primary}>
              RSVP
            </Link>
            <Link to="/our-story" className={styles.secondary}>
              Read our story
            </Link>
          </div>
        </article>
      </div>

      {/* FAQ link, tucked on the table below the letter */}
      <FaqLink />
    </section>
  );
}

export default WelcomeLetter;
