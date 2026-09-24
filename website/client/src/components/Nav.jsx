//

import { Link } from "react-router-dom";

function Nav() {
  const rsvpd = localStorage.getItem("rsvpAttending") === "true";

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/our-story">Our Story</Link>
      {rsvpd && <Link to="/schedule">Schedule</Link>}
      {rsvpd && <Link to="/faq">FAQ</Link>}
      <Link to="/rsvp">RSVP</Link>
      <Link to="/honeymoon-fund">Honeymoon Fund</Link>
      <Link to="/photogallery">Photo Gallery</Link>
      <Link to="/dogs">Our Dogs</Link>
    </nav>
  );
}

export default Nav;
