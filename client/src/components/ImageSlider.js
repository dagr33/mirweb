import React, { useState, useEffect } from 'react';
import './ImageSlider.css';

function ImageSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // You can add more images here from the photo folder
  const images = [
    '/photo/photo_2026-01-29_17-43-25.jpg',
    '/photo/photo_2026-01-29_17-43-25.jpg',
    '/photo/photo_2026-01-29_17-43-25.jpg'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [images.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="slider-container">
      <div className="slider-wrapper">
        <div 
          className="slider-track"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {images.map((image, index) => (
            <div key={index} className="slide">
              <img src={image} alt={`Slide ${index + 1}`} />
              <div className="slide-overlay"></div>
            </div>
          ))}
        </div>

        <button className="slider-arrow slider-arrow-left" onClick={prevSlide}>
          ‹
        </button>
        <button className="slider-arrow slider-arrow-right" onClick={nextSlide}>
          ›
        </button>

        <div className="slider-dots">
          {images.map((_, index) => (
            <button
              key={index}
              className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ImageSlider;
