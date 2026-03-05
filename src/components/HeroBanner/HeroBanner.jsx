import React, { memo } from 'react';
import ImageSlider from './ImageSlider';
import './HeroBanner.css';

/**
 * HeroBanner Component
 * 
 * A responsive hero banner with image/video slider
 * Supports single or multiple images/videos
 * 
 * @param {array|string} media - Array of image/video URLs or single URL
 * @param {string} heading - Main heading text
 * @param {string} subheading - Subheading text
 * @param {string} ctaText - Call-to-action button text
 * @param {function} onCtaClick - CTA button click handler
 */
const HeroBanner = memo(({
  media,
  heading = 'Welcome to Our Platform',
  subheading = 'Discover amazing experiences with us',
  ctaText = 'Get Started',
  onCtaClick = () => console.log('CTA clicked')
}) => {
  // Convert single media to array for consistency
  const mediaArray = Array.isArray(media) ? media : [media];

  return (
    <section className="hero-banner">
      {/* Background Layer */}
      <div className="hero-background">
        <ImageSlider images={mediaArray} />
        <div className="hero-overlay"></div>
      </div>

      {/* Content Layer */}
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-heading">{heading}</h1>
          <p className="hero-subheading">{subheading}</p>
          <button className="hero-cta" onClick={onCtaClick}>
            {ctaText}
          </button>
        </div>
      </div>
    </section>
  );
});

HeroBanner.displayName = 'HeroBanner';

export default HeroBanner;
