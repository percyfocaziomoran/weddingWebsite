//Percy
//Site navigation. On phones the links fold into a menu button so they don't
//stack into several rows and eat the top of the screen.

import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import styles from "./Nav.module.css";

function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  //Re-read on every route change so Schedule/FAQ appear right after RSVPing
  const rsvpd = localStorage.getItem("rsvpAttending") === "true";

  //Close the menu whenever the page changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  //Close on Escape, and stop the page behind from scrolling while it's open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { to: "/", label: "Home" },
    { to: "/our-story", label: "Our Story" },
    rsvpd && { to: "/schedule", label: "Schedule" },
    { to: "/rsvp", label: "RSVP" },
    { to: "/travel", label: "Travel" },
    { to: "/visiting-cork", label: "Visiting Cork" },
    { to: "/honeymoon-fund", label: "Honeymoon Fund" },
  ].filter(Boolean);

  return (
    <nav className={`${styles.nav} ${open ? styles.isOpen : ""}`}>
      {/* Names shown in the compact phone bar */}
      <Link to="/" className={styles.brand}>
        Elliott <span className={styles.brandAmp}>&amp;</span> Percy
      </Link>

      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={styles.bars} aria-hidden="true" />
      </button>

      <div id="site-menu" className={styles.links}>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/"}
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </div>

      {/* Tap outside the menu to close it */}
      <div
        className={styles.scrim}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
    </nav>
  );
}

export default Nav;
