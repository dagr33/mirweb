import React from 'react';
import './ArticleCard.css';

function ArticleCard({ article, horizontal = false, onClick }) {
  return (
    <div className={`article-card ${horizontal ? 'horizontal' : ''}`} onClick={onClick}>
      <div className="article-card-image">
        {article.image && article.image !== 'default' ? (
          <img src={article.image} alt={article.title} className="card-image" />
        ) : (
          <div className="card-image-placeholder"></div>
        )}
      </div>
      <div className="article-card-content">
        <h3 className="article-card-title">{article.title}</h3>
        {article.excerpt && (
          <p className="article-card-excerpt">{article.excerpt}</p>
        )}
        <div className="article-card-meta">{article.readTime}</div>
      </div>
    </div>
  );
}

export default ArticleCard;
