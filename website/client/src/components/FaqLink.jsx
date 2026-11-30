//Percy
//Small "Got questions? Read our FAQ" card, used at the bottom of several pages.

import { Link } from "react-router-dom";
import styles from "./FaqLink.module.css";

function FaqLink() {
  return (
    <Link to="/faq" className={styles.faqLink}>
      <span className={styles.faqMark} aria-hidden="true">
        ?
      </span>
      <span className={styles.faqText}>
        <span className={styles.faqKicker}>Got questions?</span>
        <span className={styles.faqTitle}>
          Read our FAQ <span aria-hidden="true">→</span>
        </span>
      </span>
    </Link>
  );
}

export default FaqLink;
