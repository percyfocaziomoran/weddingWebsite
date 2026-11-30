//Percy
//Tells the server "someone opened this page" whenever the page changes.
//Anonymous: only the page path is sent. No cookies, names or IDs.
//Skips the admin page, and skips the couple's own browser after they log in
//to the admin page (see AdminDashboard), so you don't inflate your own stats.

import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

//Empty in dev (Vite proxy handles /api); set VITE_API_URL in prod if the API lives elsewhere
const API_URL = import.meta.env.VITE_API_URL || "";

//Visits aren't counted while developing locally, unless you set
//VITE_TRACK_IN_DEV=true in client/.env to test it.
const ENABLED =
  !import.meta.env.DEV || import.meta.env.VITE_TRACK_IN_DEV === "true";

export const NO_TRACK_KEY = "ep-no-track";

function PageViewTracker() {
  const { pathname } = useLocation();
  const lastSent = useRef(null);

  useEffect(() => {
    if (!ENABLED) return;
    if (pathname.startsWith("/admin")) return;
    if (lastSent.current === pathname) return; //avoid double counts
    try {
      if (localStorage.getItem(NO_TRACK_KEY) === "1") return;
    } catch {
      //storage blocked: just count the visit
    }
    lastSent.current = pathname;

    fetch(`${API_URL}/api/stats/view`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname }),
      keepalive: true,
    }).catch(() => {
      //Never let stats break the site
    });
  }, [pathname]);

  return null;
}

export default PageViewTracker;
