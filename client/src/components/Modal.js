import React from 'react';
import './Modal.css';

function Modal({ article, onClose }) {
  if (!article) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="modal-header">
          <h2 className="modal-title">{article.title}</h2>
          {article.category && (
            <span className="modal-category">{article.category}</span>
          )}
        </div>

        {article.image && article.image !== 'default' && (
          <div className="modal-media">
            {article.image.includes('youtube.com') || article.image.includes('youtu.be') ? (
              <iframe
                src={article.image}
                title={article.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <img src={article.image} alt={article.title} />
            )}
          </div>
        )}
        <div className="modal-body">
          <div className="modal-meta">
            {article.author && <span className="modal-author">{article.author}</span>}
            {article.readTime && <span className="modal-read-time">{article.readTime}</span>}
          </div>
          
          <div className="modal-text">
            {article.excerpt}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modal;
