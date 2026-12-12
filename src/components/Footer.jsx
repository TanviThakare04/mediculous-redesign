import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="logo">
            meeticulous<span>.</span>
          </Link>

          <p>
            Making every meeting more meaningful.
            Better connections start here.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Blog</Link>
          <Link to="/gst-calculator">GST Calculator</Link>
        </div>

        <div className="footer-links">
          <h3>Company</h3>
          <a href="#about">About us</a>
          <a href="#contact">Contact</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Meeticulous. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;