import React from "react";
import { Link } from "react-router-dom";

function RelatedGuides() {
  const guides = [
    {
      category: "GST GUIDE",
      title: "Understanding GST in India",
      description:
        "Learn the basics of GST, its components and how it applies to services.",
      link: "#",
    },
    {
      category: "BUSINESS",
      title: "How to Create Professional Invoices",
      description:
        "Understand the important details every business invoice should include.",
      link: "#",
    },
    {
      category: "PRODUCTIVITY",
      title: "Simplify Your Business Workflows",
      description:
        "Explore practical ways to make everyday business processes more efficient.",
      link: "#",
    },
  ];

  return (
    <section className="related-guides">
      <div className="related-guides-heading">
        <span className="hero-label">KEEP EXPLORING</span>
        <h2>Related guides</h2>
        <p>
          Explore more useful resources to simplify your
          business and everyday work.
        </p>
      </div>

      <div className="guides-grid">
        {guides.map((guide, index) => (
          <article className="guide-card" key={index}>
            <span className="guide-category">
              {guide.category}
            </span>

            <h3>{guide.title}</h3>

            <p>{guide.description}</p>

            <a href={guide.link} className="guide-link">
              Read guide <span>↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default RelatedGuides;