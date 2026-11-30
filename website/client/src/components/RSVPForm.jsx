//Percy Focazio-Moran

import { useState } from "react";
import styles from "./RSVPForm.module.css";
import FAQ from "./FAQ";
import Schedule from "./Schedule";
import FaqLink from "./FaqLink";

//Empty in dev (Vite proxy handles /api); set VITE_API_URL in prod if the API lives elsewhere
const API_URL = import.meta.env.VITE_API_URL || "";

//The two events each person answers for
const EVENTS = [
  { key: "welcomeParty", label: "Welcome Party", when: "Fri 20 Aug" },
  { key: "wedding", label: "Wedding", when: "Sat 21 Aug" },
];

//One blank row per spot on the invite; the first is pre-filled with the invitee
function emptyPeople(maxGuests, firstName = "") {
  return Array.from({ length: Math.max(1, maxGuests) }, (_, i) => ({
    name: i === 0 ? firstName : "",
    welcomeParty: null,
    wedding: null,
    dietary: "",
  }));
}

function RSVPForm() {
  const [email, setEmail] = useState("");
  const [people, setPeople] = useState(emptyPeople(1));

  const [status, setStatus] = useState(null);
  const [errorText, setErrorText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [guestId, setGuestId] = useState(null);
  const [saved, setSaved] = useState(null); //the RSVP as the server stored it
  const [verified, setVerified] = useState(false);
  const [maxGuests, setMaxGuests] = useState(1);

  const handleLookup = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `${API_URL}/api/guestlist/${encodeURIComponent(email)}`,
      );

      //404 = the email really isn't on the list. Anything else = a server problem.
      if (res.status === 404) {
        setStatus("not-found");
        return;
      }
      if (!res.ok) {
        setStatus("server-error");
        return;
      }
      const data = await res.json();
      const max = Number(data.maxGuests) || 1;
      setMaxGuests(max);
      setPeople(emptyPeople(max, data.name || ""));
      setStatus(null);
      setVerified(true);
    } catch {
      //fetch threw = couldn't reach the server at all
      setStatus("server-error");
    }
  };

  const updatePerson = (index, changes) => {
    setPeople((prev) =>
      prev.map((p, i) => (i === index ? { ...p, ...changes } : p)),
    );
    //Clear an old "please answer..." message once they start fixing it
    if (status === "error") {
      setStatus(null);
      setErrorText("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    //Everyone with a name needs an answer for both events
    const named = people.filter((p) => p.name.trim());
    if (named.length === 0) {
      setStatus("error");
      setErrorText("Please enter at least one name.");
      return;
    }
    const missing = named.find(
      (p) => p.welcomeParty === null || p.wedding === null,
    );
    if (missing) {
      setStatus("error");
      setErrorText(
        `Please answer both the Welcome Party and Wedding questions for ${missing.name.trim()}.`,
      );
      return;
    }

    setSubmitting(true);
    try {
      const isEditing = !!guestId;
      const url = isEditing
        ? `${API_URL}/api/rsvp/${guestId}`
        : `${API_URL}/api/rsvp`;

      const res = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, people: named }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setErrorText(data.error || "Something went wrong. Please try again.");
        return;
      }

      setGuestId(data.guest._id);
      setSaved(data.guest);
      if (data.guest.attending) {
        localStorage.setItem("rsvpAttending", "true");
        localStorage.setItem("rsvpName", data.guest.name);
      } else {
        localStorage.removeItem("rsvpAttending");
        localStorage.removeItem("rsvpName");
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorText("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = () => {
    setStatus(null);
    setErrorText("");
  };

  if (!verified) {
    return (
      <>
        <form onSubmit={handleLookup} className={styles.form}>
          <label>
            Enter your Email
            <input
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <button type="submit" className={styles.button}>
            Find My Invite
          </button>
          {status === "not-found" && (
            <p className={styles.message} role="alert">
              Sorry, we couldn&apos;t find that email on the guest list.
            </p>
          )}
          {status === "server-error" && (
            <p className={styles.message} role="alert">
              Something went wrong on our end and we couldn&apos;t check the
              list. Please try again in a moment.
            </p>
          )}
        </form>
        <FaqLink />
      </>
    );
  }
  //if verified, it continues...

  if (status === "success") {
    const isAttending = saved?.attending;
    return (
      <div className={styles.done}>
        <div className={styles.thanks}>
          <p className={styles.thanksText}>
            {isAttending
              ? "Thank you for your RSVP! We look forward to seeing you :P"
              : "Thanks for letting us know. We'll miss you!"}
          </p>

          {/* What they told us, so they can double-check */}
          <ul className={styles.summaryList}>
            {(saved?.people || []).map((p, i) => (
              <li key={i}>
                <strong>{p.name}</strong>
                <span>
                  Welcome Party: {p.welcomeParty ? "Yes" : "No"} · Wedding:{" "}
                  {p.wedding ? "Yes" : "No"}
                </span>
                {p.dietary && <span>Dietary needs: {p.dietary}</span>}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={handleEdit}
            className={styles.secondaryButton}
          >
            Edit RSVP
          </button>
        </div>
        {isAttending && <Schedule />}
        {isAttending && <FAQ />}
        {/* Guests who aren't coming don't get the full FAQ, so link to it */}
        {!isAttending && <FaqLink />}
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <p className={styles.formIntro}>
          {maxGuests > 1
            ? `Your invite is for up to ${maxGuests} people. Let us know who's coming to what, and leave any extra names blank.`
            : "Let us know which events you can come to."}
          <span className={styles.inviteEmail}>Invite for {email.trim()}</span>
        </p>

        {people.map((person, i) => {
          const hasName = person.name.trim() !== "";
          return (
            <fieldset className={styles.person} key={i}>
              <legend className={styles.personTitle}>
                {maxGuests > 1 ? `Guest ${i + 1}` : "Your RSVP"}
              </legend>

              <label>
                Name
                <input
                  value={person.name}
                  onChange={(e) => updatePerson(i, { name: e.target.value })}
                  autoComplete={i === 0 ? "name" : "off"}
                  placeholder={i === 0 ? "" : "Optional"}
                  maxLength={100}
                />
              </label>

              {/* Extra spots only ask the questions once a name is entered */}
              {(i === 0 || hasName) &&
                EVENTS.map((ev) => (
                  <div
                    className={styles.question}
                    role="radiogroup"
                    aria-label={`Will ${person.name.trim() || "this guest"} come to the ${ev.label}?`}
                    key={ev.key}
                  >
                    <p className={styles.questionText}>
                      {ev.label}
                      <span className={styles.questionWhen}>{ev.when}</span>
                    </p>
                    <div className={styles.choices}>
                      {[
                        [true, "Yes"],
                        [false, "No"],
                      ].map(([value, text]) => (
                        <label
                          key={text}
                          className={`${styles.choice} ${
                            person[ev.key] === value ? styles.choiceOn : ""
                          }`}
                        >
                          <input
                            type="radio"
                            name={`person-${i}-${ev.key}`}
                            checked={person[ev.key] === value}
                            onChange={() =>
                              updatePerson(i, { [ev.key]: value })
                            }
                          />
                          <span className={styles.choiceText}>{text}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

              {(i === 0 || hasName) && (
                <label>
                  Dietary needs
                  <input
                    value={person.dietary}
                    onChange={(e) =>
                      updatePerson(i, { dietary: e.target.value })
                    }
                    placeholder="Allergies, vegetarian, etc. (optional)"
                    maxLength={300}
                  />
                </label>
              )}
            </fieldset>
          );
        })}

        <button type="submit" className={styles.button} disabled={submitting}>
          {submitting ? "Sending..." : "Submit RSVP"}
        </button>
        {status === "error" && (
          <p className={styles.message} role="alert">
            {errorText}
          </p>
        )}
      </form>
      <FaqLink />
    </>
  );
}

export default RSVPForm;
