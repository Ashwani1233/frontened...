import React from "react";
import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
import "./BannerCarousel.css";

function BannerCarousel() {
  const navigate = useNavigate();

  const bannerImages = [
    {
      src: "https://assets.tatacliq.com/medias/sys_master/images/66280980578334.jpg",
      category: "Mens-Wear",
    },
    {
      src: "https://assets.tatacliq.com/medias/sys_master/images/66280980447262.jpg",
      category: "apparel",
    },
    {
      src: "https://assets.tatacliq.com/medias/sys_master/images/66280980512798.jpg",
      category: "Ethnic-Wear",
    },
    {
      src: "https://assets.tatacliq.com/medias/sys_master/images/65985294893086.jpg",
      category: "Footwear",
    },
    {
      src: "https://assets.tatacliq.com/medias/sys_master/images/66280980643870.jpg",
      category: "Styli",
    },
    {
      src: "https://assets.tatacliq.com/medias/sys_master/images/66280980774942.jpg",
      category: "Indian-Wear",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: false,
  };

  const handleClick = (category) => {
    
    navigate(`/category/${category}`);
  };

  return (
    <div className="banner-carousel">
      <Slider {...settings}>
        {bannerImages.map(({ src, category }, index) => (
          <div
            key={index}
            onClick={() => handleClick(category)}
            style={{ cursor: "pointer" }}
          >
            <img src={src} alt={`Banner ${index + 1}`} className="banner-img" />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default BannerCarousel;
