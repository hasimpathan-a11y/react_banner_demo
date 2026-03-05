import React, { useState, useEffect, useCallback } from 'react';

// Navigation icons
const ChevronLeftIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
  </svg>
);

/**
 * ImageSlider Component
 * 
 * A smooth carousel with auto-play and manual navigation controls
 * Supports both images and videos
 * 
 * @param {array} images - Array of image/video URLs
 * @param {number} interval - Auto-play interval in milliseconds (default: 5000)
 */
const ImageSlider = ({ images = [], interval = 5000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Helper function to detect if URL is a video
  const isVideo = (url) => {
    if (!url) return false;
    const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov'];
    return videoExtensions.some(ext => url.toLowerCase().includes(ext));
  };

  // Render media element (image or video)
  const renderMedia = (media, index, isActive = false) => {
    const className = `slider-image ${isActive ? 'active' : ''}`;
    const key = index !== undefined ? index : 'single';

    if (isVideo(media)) {
      return (
        <video
          key={key}
          src={media}
          className={className}
          autoPlay
          muted
          loop
          playsInline
        />
      );
    }

    return (
      <img
        key={key}
        src={media}
        alt={index !== undefined ? `Slide ${index + 1}` : 'Hero background'}
        className={className}
      />
    );
  };

  // Handle next slide
  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  }, [images.length]);

  // Handle previous slide
  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  }, [images.length]);

  // Handle dot click
  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(nextSlide, interval);
    return () => clearInterval(timer);
  }, [images.length, interval, nextSlide]);

  // Handle case where no images are provided
  if (!images || images.length === 0) {
    return (
      <div style={{ 
        width: '100%', 
        height: '100%', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
      }} />
    );
  }

  // Single image/video - no controls needed
  if (images.length === 1) {
    return renderMedia(images[0], undefined, true);
  }

  return (
    <div className="image-slider">
      {/* Render all images/videos */}
      {images.map((media, index) => 
        renderMedia(media, index, index === currentIndex)
      )}

      {/* Navigation Controls */}
      <div className="slider-controls">
        {/* Previous Button */}
        <button 
          className="slider-button" 
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <ChevronLeftIcon />
        </button>

        {/* Dots Indicator */}
        <div className="slider-dots">
          {images.map((_, index) => (
            <button
              key={index}
              className={`slider-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Next Button */}
        <button 
          className="slider-button" 
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
};

export default ImageSlider;
