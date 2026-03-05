import React, { useRef } from 'react';
import './ExploreDestinations.css';

const DESTINATIONS = [
  {
    id: 1,
    name: 'Singapore',
    image: '/images/beautiful-diamond-beach-penida-island-bali-indonesia.jpg'
  },
  {
    id: 2,
    name: 'United Arab Emirates',
    image: '/images/hawaii-beach-landscape-with-nature-coastline.jpg'
  },
  {
    id: 3,
    name: 'Germany',
    image: '/images/beautiful-diamond-beach-penida-island-bali-indonesia.jpg'
  },
  {
    id: 4,
    name: 'France',
    image: '/images/large-pool-with-umbrellas-hammocks.jpg'
  },
];

const DestinationCard = ({ name, image }) => {
  return (
    <div className="destination-card">
      <div className="destination-image">
        <img src={image} alt={name} />
      </div>
      <div className="destination-name">
        <p>{name}</p>
      </div>
    </div>
  );
};

const ExploreDestinations = () => {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleViewAll = () => {
    console.log('View all destinations clicked');
    // Add your navigation logic here
  };

  return (
    <section className="explore-destinations">
      <div className="explore-header">
        <h2 className="explore-title">Explore destinations</h2>
        <div className="explore-controls">
          <button className="view-all-btn" onClick={handleViewAll}>
            View all
          </button>
          <button 
            className="scroll-btn scroll-btn-left" 
            onClick={() => scroll('left')}
            aria-label="Scroll left"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button 
            className="scroll-btn scroll-btn-right" 
            onClick={() => scroll('right')}
            aria-label="Scroll right"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="destinations-scroll-container" ref={scrollContainerRef}>
        <div className="destinations-grid">
          {DESTINATIONS.map((destination) => (
            <DestinationCard 
              key={destination.id}
              name={destination.name}
              image={destination.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreDestinations;
