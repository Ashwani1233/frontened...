import React from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import "./PromoBanner.css";

const bannerImages = [
  {
    src: "https://assets.tatacliq.com/medias/sys_master/images/66056092450846.png",
    category: "Evening-Shirts",
  },
  
];

function BannerCarousel() {
  const settings = {
    dots: true,
    infinite: false,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: false,
  };

  return (
    <div className="banner">
      <Slider {...settings}>
        {bannerImages.map(({ src, category }, index) => (
          <div key={index}>
            <Link to={`/category/${category}`}>
              <img src={src} alt={`Banner ${index + 1}`} className="banner-img" />
            </Link>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default BannerCarousel;
