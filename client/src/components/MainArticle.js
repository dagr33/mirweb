import React from 'react';
import './MainArticle.css';

function MainArticle({ article, onClick }) {
  if (!article) return null;
  
  return (
    <article className="main-article" onClick={onClick}>
      <div className="main-article-content">
        <div className="main-article-text">
          <span className="category">{article.category}</span>
          <h2 className="main-title">{article.title}</h2>
          
          {article.excerpt && (
            <p className="main-excerpt">{article.excerpt}</p>
          )}
          
          <div className="article-meta">
            <div className="read-time">{article.readTime}</div>
            {article.author && (
              <div className="author-info">
                <div className="author-avatar"></div>
                <span className="author-name">BY {article.author}</span>
              </div>
            )}
          </div>
        
        </div>
        
        <div className="main-article-image">
          {article.image && article.image !== 'default' ? (
            <img src={article.image} alt={article.title} className="featured-image" />
          ) : (
            <div className="image-placeholder"></div>
          )}
        </div>
      </div>
    </article>
  );
}

export default MainArticle;
