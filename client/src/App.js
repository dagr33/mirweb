import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Navigation from './components/Navigation';
import ImageSlider from './components/ImageSlider';
import MainArticle from './components/MainArticle';
import ArticleCard from './components/ArticleCard';
import Modal from './components/Modal';

function App() {
  const [articles, setArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [featuredArticle, setFeaturedArticle] = useState(null);

  useEffect(() => {
    // Fetch directly from SheetDB API
    fetch('https://sheetdb.io/api/v1/3m0tziic2ns4n')
      .then(res => res.json())
      .then(data => {
        if (data.error || !Array.isArray(data)) {
          console.error('SheetDB error:', data.error || 'Invalid data format');
          return;
        }
        
        // Transform SheetDB data to article format
        const articles = data.map((row, index) => ({
          id: index + 1,
          category: row.category || 'NEWS',
          title: row.title || 'Untitled Article',
          excerpt: row.text || '',
          author: row.author || '',
          readTime: row.readTime || '5 MIN READ',
          image: row.image || 'default',
          featured: index === 0 // Make first article featured
        }));
        
        setFeaturedArticle(articles.find(article => article.featured));
        setArticles(articles.filter(article => !article.featured));
      })
      .catch(err => console.error('Error fetching articles:', err));
  }, []);

  const handleCardClick = (article) => {
    setSelectedArticle(article);
  };

  const handleCloseModal = () => {
    setSelectedArticle(null);
  };

  return (
    <div className="App">
      <div className="fixed-header">
        <Header />
        <Navigation />
      </div>
      
      <div className="slider-section">
        <ImageSlider />
      </div>
      
      <div className="content-container">
        <div className="main-content">
          {featuredArticle && (
            <MainArticle 
              article={featuredArticle} 
              onClick={() => handleCardClick(featuredArticle)}
            />
          )}
          
          <div className="next-section">
            <h3></h3>
            {articles[2] && (
              <ArticleCard 
                article={articles[2]} 
                horizontal={true}
                onClick={() => handleCardClick(articles[2])}
              />
            )}
          </div>
        </div>
        
        <aside className="sidebar">
          {articles.slice(0, 3).map(article => (
            <ArticleCard 
              key={article.id} 
              article={article}
              onClick={() => handleCardClick(article)}
            />
          ))}
        </aside>
      </div>

      {selectedArticle && (
        <Modal 
          article={selectedArticle} 
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
