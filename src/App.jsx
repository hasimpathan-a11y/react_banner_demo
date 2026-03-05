import React, { useState } from 'react';
import { HeroBanner } from './components/HeroBanner';
import { ExploreDestinations } from './components/ExploreDestinations';
import './App.css';

// Media configurations - moved outside component for better performance
const MEDIA_CONFIG = {
  multiple: [
    '/images/beautiful-diamond-beach-penida-island-bali-indonesia.jpg',
    '/images/hawaii-beach-landscape-with-nature-coastline.jpg',
    '/images/large-pool-with-umbrellas-hammocks.jpg',
    '/images/tropical-island-paradise-with-turquoise-waters-white-sand-beach.jpg'
  ],
  single: ['/images/hawaii-beach-landscape-with-nature-coastline.jpg'],
  video: ['/videos/banner_video_1.mp4'],
  multipleVideos: [
    '/videos/banner_video_1.mp4',
    '/videos/banner_video.mp4'
  ],
  mixed: [
    '/images/beautiful-diamond-beach-penida-island-bali-indonesia.jpg',
    '/images/hawaii-beach-landscape-with-nature-coastline.jpg',
    '/videos/banner_video.mp4',
    '/images/tropical-island-paradise-with-turquoise-waters-white-sand-beach.jpg'
  ]
};

// Control panel button configs
const MEDIA_TYPES = [
  { key: 'multiple', label: 'Multiple Images' },
  { key: 'single', label: 'Single Image' },
  { key: 'video', label: 'Single Video' },
  { key: 'multipleVideos', label: 'Multiple Videos' },
  { key: 'mixed', label: 'Mixed (Images + Video)' }
];

function App() {
  const [mediaType, setMediaType] = useState('multiple');

  const handleCtaClick = () => {
    alert('CTA Button Clicked! Add your custom action here.');
  };

  return (
    <div className="app">
      {/* Control Panel - Demo Only */}
      <div className="control-panel">
        <h3>Select Media Type:</h3>
        <div className="button-group">
          {MEDIA_TYPES.map(({ key, label }) => (
            <button 
              key={key}
              className={mediaType === key ? 'active' : ''}
              onClick={() => setMediaType(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Banner */}
      <HeroBanner
        media={MEDIA_CONFIG[mediaType]}
        heading="Discover Your Adventure"
        subheading="Experience breathtaking landscapes and unforgettable moments"
        ctaText="Start Exploring"
        onCtaClick={handleCtaClick}
      />

      {/* Explore Destinations Section */}
      <ExploreDestinations />
    </div>
  );
}

export default App;
