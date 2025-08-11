import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Cards.css';

const categories = [
  {
    id: 1,
    image: 'https://assets.tatacliq.com/medias/sys_master/images/66281004007454.png',
    category: "Shine",
  },
  {
    id: 2,
    image: 'https://assets.tatacliq.com/medias/sys_master/images/66281003941918.png',
    category: 'Diamond',
  },
  {
    id: 3,
    image: 'https://assets.tatacliq.com/medias/sys_master/images/66281004072990.png',
    category: 'Bangels',
  },
  {
    id: 4,
    image: 'https://assets.tatacliq.com/medias/sys_master/images/66281004138526.png',
    category: 'Rings',
  },
  
];


const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalItems = categories.length;
  const visibleCount = 4;

  const getVisibleItems = () => {
    return Array.from({ length: visibleCount }, (_, i) => {
      const index = (currentIndex + i) % totalItems;
      return categories[index];
    });
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + totalItems) % totalItems
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % totalItems
    );
  };

  return (
    <div className="carousel">
      <div className="carousel__heading">Moment In Time</div>
      <div className="carousel__buttons">
        <button onClick={handlePrev} className="carousel__arrow-btn" aria-label="Previous">
          <ChevronLeft size={20} />
        </button>
        <button onClick={handleNext} className="carousel__arrow-btn" aria-label="Next">
          <ChevronRight size={20} />
        </button>
      </div>
      <div className="carousel__grid">
        {getVisibleItems().map((item) => (
          <div key={item.id} className="carousel__card active">
            <Link to={`/category/${item.category}`}>
              <img
                src={item.image}
                alt={`${item.category} category`}
                className="carousel__image"
              />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;

















