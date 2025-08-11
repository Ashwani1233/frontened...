import React, { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";
import ProductList from "../../components/ProductList/ProductList";
import SortDropdown from "../../components/SortDropdown";
import "./CategoryPage.css";

const normalize = (str) => (str ? str.toLowerCase().replace(/\s+/g, "-") : "");


const useQuery = () => new URLSearchParams(useLocation().search);

const CategoryPage = () => {
  const { category } = useParams(); 
  const query = useQuery();
  const brandQuery = query.get("brand");

  const [products, setProducts] = useState([]);
  const [sortOption, setSortOption] = useState("Popularity");
  const [visibleCount, setVisibleCount] = useState(12);
  const [activeFilters, setActiveFilters] = useState({
    brand: [],
    productType: [],
    colour: [],
    category: [],
    size: [],
    price: [],
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products");
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Error loading products:", err);
      }
    };
    fetchProducts();
  }, []);


  const cleanProducts = products.filter(
    (p) => p && p.category && p.brand && p.colour
  );

  const normalizedCategory = normalize(category);

  
  let baseFilteredProducts = cleanProducts;

  if (brandQuery) {
    const brandNormalized = brandQuery.toLowerCase().trim();
    baseFilteredProducts = cleanProducts.filter(
      (p) => p.brand.toLowerCase().trim() === brandNormalized
    );
  } else if (category) {
    baseFilteredProducts = cleanProducts.filter((p) => {
      const cat = normalize(p.category);
      const type = p.productType ? normalize(p.productType) : "";
      return cat === normalizedCategory || type === normalizedCategory;
    });

    if (baseFilteredProducts.length === 0) {
      console.warn("⚠️ No products matched category:", category);
    }
  }

  
  const filteredItems = baseFilteredProducts.filter((item) => {
    const { brand, productType, colour, category, sizes, price } = item;
    const f = activeFilters;

    if (f.brand.length && !f.brand.includes(brand)) return false;
    if (f.productType.length && !f.productType.includes(productType)) return false;
    if (f.colour.length && !f.colour.includes(colour)) return false;
    if (f.category.length && !f.category.includes(category)) return false;
    if (
      f.size.length &&
      (!Array.isArray(sizes) || !sizes.some((s) => f.size.includes(s)))
    )
      return false;
    if (
      f.price.length &&
      !f.price.some(({ min, max }) => price >= min && price <= max)
    )
      return false;

    return true;
  });

  
  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortOption) {
      case "Price Low to High":
        return a.price - b.price;
      case "Price High to Low":
        return b.price - a.price;
      case "Discounts":
        return parseInt(b.discount || "0") - parseInt(a.discount || "0");
      case "New Arrivals":
        return new Date(b.createdAt) - new Date(a.createdAt);
      default:
        return 0;
    }
  });

  const visibleProducts = sortedItems.slice(0, visibleCount);

  return (
    <div className="category-page">
      <h3 className="heading">
        {brandQuery
          ? `Showing ${brandQuery} Products`
          : category
          ? `${category.replace(/-/g, " ")} For Shop`
          : "All Products"}
      </h3>

      <div className="content-layout" style={{ display: "flex" }}>
        <div style={{ flex: "0 0 250px", marginRight: "20px" }}>
          <FilterSidebar
            selectedFilters={activeFilters}
            onFilterChange={setActiveFilters}
            products={baseFilteredProducts}
          />
        </div>

        <div style={{ flex: 1 }}>
          <SortDropdown onSortChange={setSortOption} />
          <ProductList products={visibleProducts} />

          {visibleCount < sortedItems.length && (
            <button
              className="show-more-btn"
              onClick={() => setVisibleCount((prev) => prev + 12)}
            >
              Show More Products
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
