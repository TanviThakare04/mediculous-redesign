import React from "react";
import "../styles/gstCalculator.css";
import GSTCalculatorForm from "../components/GSTCalculatorForm";
import FAQ from "../components/FAQ";
import RelatedGuides from "../components/RelatedGuides";

function GSTCalculator() {
 return (
  <main className="gst-page">
    <section className="gst-hero">
      <div className="gst-container">
        <div className="gst-breadcrumb">
          Home / GST Calculator
        </div>

        <span className="hero-label">
          SIMPLE GST CALCULATOR
        </span>

        <h1>
          GST Calculator <span>for Services</span>
        </h1>

        <p className="gst-description">
          Calculate GST quickly and accurately.
          Add or extract GST from your service amount
          with just a few clicks.
        </p>
      </div>
    </section>

    <GSTCalculatorForm />
    <FAQ />
    <RelatedGuides />
    <section className="gst-promo">
  <div className="gst-promo-content">
    <span className="hero-label">WORK SMARTER</span>

    <h2>
      Make every meeting
      <span> more meaningful.</span>
    </h2>

    <p>
      Discover smarter ways to manage meetings,
      improve collaboration and make your team's
      work more productive.
    </p>

    <a href="/" className="gst-promo-link">
      Explore our journal <span>↗</span>
    </a>
  </div>
</section>
  </main>
);
}

export default GSTCalculator;