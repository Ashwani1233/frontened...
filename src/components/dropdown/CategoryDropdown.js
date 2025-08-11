import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CategoryDropdown.css";


const categoryData = {
  "Women's Fashion": {
    popular: [
      "Girly-Fashion",
      "Apparel",
      "Kurtis & Kurtas",
      "Suits",
      "Sarees and Lehenga Sets",
      "Western Wear",
      "apparel",
      "Lifestyle",
      "Occasion-Edit"
    ],
    featured: ["Saree-Chic","Skylee","A-Line", "Ethnic Dresses", "bag", "Handbags","Backpacks","westside"]
  },
  "Men's Fashion": {
    popular: ["Monochrome-Fits","Evening-Shirts","Mens-Wear","Shirts", "T-Shirts","Lifestyle","Sweatshirts", "Jeans"],
    featured: ["Jackets", "Trousers & Chinos", "Sneakers", "Formal Shoes"]
  },
  "Kid's Fashion": {
    popular: ["T-shirts", "Girls-Wear", "Shorts","Kids-Wear"],
    featured: ["Indian-Wear", "Dress", "Clothing-Set"]
  },
  Footwear: {
    popular: ["Sneakers", "Formal", "Footwear","Sandals & Floaters"],
    featured: ["Home & Beach Wear", "westside",'Bata','Sandals']
  },
  Jewellery: {
    popular: ["Bracelet", "rings", "Shine"],
    featured: ["Rings", "Diamond", "Bangels"]
  },

  Beauty:{
    popular: ["Beauty"],
   featured: ["Beauty"]
  },
  
  HealtyLiving:{
    popular: ['Healty-Living'],
    featured: ['Healty-Living']
  
  },

};


const categories = Object.keys(categoryData);


const normalize = (str) =>
  str ? str.toLowerCase().replace(/\s+/g, "-") : "";

export default function CategoryDropdown() {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const navigate = useNavigate();

  const handleCategoryClick = (item) => {
    navigate(`/category/${normalize(item)}`); 
  };

  return (
    <div className="category-dropdown">
      {}
      <div className="category-sidebar">
        {categories.map((cat) => (
          <div
            key={cat}
            className={`category-item ${
              selectedCategory === cat ? "active" : ""
            }`}
            onMouseEnter={() => setSelectedCategory(cat)}
            tabIndex={0}
            onFocus={() => setSelectedCategory(cat)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ")
                setSelectedCategory(cat);
            }}
          >
            {cat}
          </div>
        ))}
      </div>

     
      <div className="category-content">
        
        <div className="category-column">
          <h4>Popular</h4>
          <ul>
            {categoryData[selectedCategory].popular.map((item) => (
              <li
                key={item}
                onClick={() => handleCategoryClick(item)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ")
                    handleCategoryClick(item);
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Featured */}
        <div className="category-column">
          <h4>Featured</h4>
          <ul>
            {categoryData[selectedCategory].featured.map((item) => (
              <li
                key={item}
                onClick={() => handleCategoryClick(item)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ")
                    handleCategoryClick(item);
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

