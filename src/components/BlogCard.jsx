
import React from "react";

function BlogCard({ article }) {
  return (
    <article className="blog-card">
      <div className="blog-card-image">
        <img src={article.image} alt={article.title} />
      </div>

      <div className="blog-card-content">
        <p className="article-category">{article.category}</p>

        <h3>{article.title}</h3>

        <p className="blog-card-description">
          {article.description}
        </p>

        <a href="#read-article" className="read-link">
          Read article <span>↗</span>
        </a>
      </div>
    </article>
  );
}

export default BlogCard;
