import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../../Contexts/CartContext";
import "./ProductDetailPage.css";

const fallbackImage = "https://via.placeholder.com/300x300?text=No+Image";

const TataCliqDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart = () => console.warn("Cart context not ready") } = useCart() || {};

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setProduct(null);
      setLoading(false);
      setError("Invalid product ID.");
      return;
    }

    const fetchProductAndRelated = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setProduct(data);
        setSelectedSize(null);

        // Fetch related products by category
        const relatedRes = await fetch(
          `http://localhost:5000/api/products?category=${encodeURIComponent(data.category)}`
        );
        const related = await relatedRes.json();
        setRelatedProducts(related.filter((p) => p._id !== data._id));
      } catch (err) {
        console.error("Error fetching product:", err);
        setError(err.message || "Something went wrong.");
        setProduct(null);
        setRelatedProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProductAndRelated();
  }, [id]);

  const handleAddToBag = async () => {
    if (product?.size?.length > 0 && !selectedSize) {
      alert("Please select a size before adding.");
      return;
    }

    const cartItem = {
      productId: product._id,
      selectedSize: selectedSize || "Free Size",
      quantity: 1,
      title: product.title,
      brand: product.brand,
      image: product.images?.[0] || fallbackImage,
      price: product.price,
      originalPrice: product.originalPrice,
      discount: product.discount,
    };

    try {
      await addToCart(cartItem);
      alert("Added to bag!");
    } catch (err) {
      console.error("Failed to add to cart:", err);
      alert("Failed to add item to cart.");
    }
  };

  const handleBuyNow = async () => {
    await handleAddToBag();
    navigate("/checkout");
  };

  if (loading) return <p>Loading product details...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!product) return <p>Product not found</p>;

  return (
    <>
      <div className="tatacliq-detail-container">
        {/* LEFT IMAGE GALLERY */}
        <div className="tatacliq-gallery">
          <div className="tatacliq-gallery-top">
            {[0, 1].map((i) => (
              <div className="tatacliq-item" key={i}>
                <img
                  src={product.images?.[i] || fallbackImage}
                  alt={`${product.title} view ${i + 1}`}
                />
                {i === 0 && product.discount && (
                  <span className="tatacliq-discount">{product.discount} Off</span>
                )}
                {i === 1 && <span className="tatacliq-finer">Finer Details</span>}
              </div>
            ))}
          </div>

          <div className="tatacliq-gallery-bottom">
            {(product.images?.slice(2, 5) || []).map((img, idx) => (
              <div className="tatacliq-item" key={idx}>
                <img src={img || fallbackImage} alt={`${product.title} view ${idx + 3}`} />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PRODUCT INFO */}
        <div className="tatacliq-right-info">
          <h2 className="tatacliq-brand">{product.brand}</h2>
          <p className="tatacliq-title">{product.title}</p>

          <div className="tatacliq-price-section">
            <span className="price">₹{product.price}</span>
            {product.originalPrice && (
              <span className="original-price">₹{product.originalPrice}</span>
            )}
            {product.discount && <span className="discount">{product.discount} Off</span>}
          </div>

          <div className="tatacliq-rating">
            ⭐ {product.rating ?? 4.5} <span>({product.reviews ?? 0} Reviews)</span>
          </div>

          <div className="tatacliq-size-section">
            <strong>Select Size:</strong>
            <div className="sizes">
              {Array.isArray(product.size) && product.size.length > 0 ? (
                product.size.map((size) => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? "selected" : ""}`}
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))
              ) : (
                <p>Free Size</p>
              )}
            </div>
          </div>

          <div className="tatacliq-actions">
            <button className="buy-now" onClick={handleBuyNow}>
              Buy Now
            </button>
            <button className="add-to-bag" onClick={handleAddToBag}>
              Add to Bag
            </button>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="similar-products-section" aria-label="Similar Products">
          <h3>Similar Products</h3>
          <div className="similar-products-scroll">
            {relatedProducts.map((item) => (
              <div
                key={item._id}
                className="similar-product-card"
                onClick={() => navigate(`/product/${item._id}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && navigate(`/product/${item._id}`)}
                aria-label={`View details for ${item.title}`}
              >
                <img src={item.images?.[0] || fallbackImage} alt={item.title} />
                <div className="similar-info">
                  <p className="brand">{item.brand}</p>
                  <p className="title">{item.title}</p>
                  <span className="price">₹{item.price}</span>
                  {item.originalPrice && (
                    <span className="original-price">₹{item.originalPrice}</span>
                  )}
                  {item.discount && <span className="discount">{item.discount} Off</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export default TataCliqDetailPage;
