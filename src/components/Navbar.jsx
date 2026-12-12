
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        meeticulous<span>.</span>
      </Link>

      <div className="nav-actions">
        <Link to="/" className="resource-link">
          Resources
        </Link>

        <Link to="/gst-calculator" className="get-started">
          Explore GST Calculator <span>↗</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;


