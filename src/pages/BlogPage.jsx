import React, { useState } from "react";

import "../styles/blog.css";

import FeaturedArticle from "../components/FeaturedArticle";
import BlogCard from "../components/BlogCard";
import Pagination from "../components/Pagination";

import blogData from "../data/blogData";

function BlogPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const articlesPerPage = 2;

  const totalPages = Math.ceil(blogData.length / articlesPerPage);

  const startIndex = (currentPage - 1) * articlesPerPage;

  const currentArticles = blogData.slice(
    startIndex,
    startIndex + articlesPerPage,
  );

  return (
    <main className="blog-page">
      <section className="blog-hero">
        <span className="hero-label">THE MEETICULOUS JOURNAL</span>

        <h1>
          Ideas worth <span>meeting.</span>
        </h1>

        <p className="hero-description">
          Discover fresh perspectives, practical insights and thoughtful ideas
          on meetings, productivity and better ways of working.
        </p>
      </section>

      <FeaturedArticle />

      <section className="blog-grid-section">
     
        <div className="blog-grid-heading">
          <span className="hero-label">EXPLORE OUR JOURNAL</span>

          <h2>Latest articles</h2>

          <p>
            Thoughtful insights, fresh perspectives and practical ideas to help
            you work smarter and collaborate better.
          </p>
        </div>

        <div className="blog-grid">
          {currentArticles.map((article) => (
            <BlogCard key={article.id} article={article} />
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </section>
    </main>
  );
}

export default BlogPage;
