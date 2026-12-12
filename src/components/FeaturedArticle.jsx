
import React from "react";

function FeaturedArticle() {
  return (
    <section className="featured-section">

      <div className="featured-card">

      
        <div className="featured-image">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000"
            alt="Modern collaborative workspace"
          />
        </div>

      
        <div className="featured-content">

          <span className="featured-tag">
            FEATURED ARTICLE
          </span>

          <p className="article-category">
            PRODUCTIVITY • 8 MIN READ
          </p>

          <h2>
            The art of creating meetings that actually matter
          </h2>

          <p className="featured-description">
            Better meetings don't happen by accident.
            Discover how thoughtful planning, clear
            communication and the right tools can
            transform the way teams work together.
          </p>

          <a href="#read-article" className="read-link">
            Read the article <span>↗</span>
          </a>

        </div>

      </div>

    </section>
  );
}

export default FeaturedArticle;
