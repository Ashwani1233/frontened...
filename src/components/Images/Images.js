import React from 'react';
import { Link } from 'react-router-dom';
import './Images.css';

// Image sources
const images = [
'https://assets.tatacliq.com/medias/sys_master/images/66281002237982.png',
'https://assets.tatacliq.com/medias/sys_master/images/66281002303518.png',
'https://assets.tatacliq.com/medias/sys_master/images/66281002369054.png',
'https://assets.tatacliq.com/medias/sys_master/images/66281002434590.png',
'https://assets.tatacliq.com/medias/sys_master/images/66281002500126.png',
'https://assets.tatacliq.com/medias/sys_master/images/66281002565662.png',
'https://assets.tatacliq.com/medias/sys_master/images/66281002631198.png',
'https://assets.tatacliq.com/medias/sys_master/images/66281002696734.png',
'https://assets.tatacliq.com/medias/sys_master/images/66281002762270.png',
'https://assets.tatacliq.com/medias/sys_master/images/66281002827806.png',
'https://assets.tatacliq.com/medias/sys_master/images/66281002893342.png'

];



const categoryMap = [
  "Girly-Fashion", "Skylee", "Mens-Wear", "Bag",
  "Watches", "Westside", "Kids-Wear", "Shine",
  "Beauty",  "Decor", "Healty-Living"
];

const Gallery = () => {
  return (
    <div className="gallery-container">
      {images.map((src, index) => {
        const categorySlug = categoryMap[index].toLowerCase().replace(/\s+/g, '-');

        return (
          <Link
            to={`/category/${categorySlug}`}
            key={index}
            className="image-card"
          >
            <img src={src} alt={`Category ${index + 1}`} />
          </Link>
        );
      })}
    </div>
  );
};

export default Gallery;

