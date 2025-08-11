import React, { createContext, useState, useEffect, useContext } from 'react';

const WishlistContext = createContext();

const getToken = () => {
  
  const token = localStorage.getItem('token');
  if (!token || token === 'null' || token === 'undefined') return null;
  return token;
};

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    const fetchWishlist = async () => {
      const token = getToken();
      if (!token) {
        console.warn('No valid token found, skipping wishlist fetch');
        return;
      }

      try {
        const res = await fetch('http://localhost:5000/api/wishlist', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          console.error('Failed to fetch wishlist:', await res.text());
          return;
        }

        const data = await res.json();

        if (Array.isArray(data.products)) {
          const normalized = data.products.map((item) => {
            const product = item.productId;

            const imageUrl =
              product.images?.[0]?.url ||
              (typeof product.images?.[0] === 'string'
                ? product.images[0]
                : null) ||
              '/images/placeholder.jpg';

            return {
              ...product,
              id: product._id || product.id,
              selectedSize: item.size,
              images: product.images || [],
              image: imageUrl,
            };
          });

          setWishlistItems(normalized);
        }
      } catch (error) {
        console.error('Fetch wishlist error:', error);
      }
    };

    fetchWishlist();
  }, []);

  const addToWishlist = async (item) => {
    const token = getToken();
    if (!token) {
      alert('Please login to add items to wishlist.');
      return;
    }

    const itemId = item._id || item.id;
    const size = item.selectedSize || 'Free Size';

    const isLocalDemoProduct = typeof itemId === 'number';

    const exists = wishlistItems.some(
      (p) => p.id === itemId && p.selectedSize === size
    );
    if (exists) {
      alert('Item already in wishlist.');
      return;
    }

    if (isLocalDemoProduct) {
      
      const imageUrl =
        item.images?.[0]?.url ||
        (typeof item.images?.[0] === 'string' ? item.images[0] : null) ||
        '/images/placeholder.jpg';

      setWishlistItems((prev) => [
        ...prev,
        {
          ...item,
          id: itemId,
          selectedSize: size,
          images: item.images || [imageUrl],
          image: imageUrl,
        },
      ]);
      return;
    }

    if (!itemId || itemId.length !== 24) {
      alert('Please select a valid size and product before adding to wishlist.');
      console.warn('Invalid productId for backend:', itemId);
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/wishlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId: itemId, size }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error('Add wishlist failed:', errorText);
        alert('Failed to add item to wishlist. Please try again.');
        return;
      }

      await res.json();

      const imageUrl =
        item.images?.[0]?.url ||
        (typeof item.images?.[0] === 'string' ? item.images[0] : null) ||
        '/images/placeholder.jpg';

      setWishlistItems((prev) => [
        ...prev,
        {
          ...item,
          id: itemId,
          selectedSize: size,
          images: item.images || [imageUrl],
          image: imageUrl,
        },
      ]);
    } catch (err) {
      console.error('Wishlist add error:', err);
      alert('An error occurred while adding to wishlist.');
    }
  };

  const removeFromWishlist = async (itemId, selectedSize) => {
    const token = getToken();
    if (!token) {
      alert('Please login to remove items from wishlist.');
      return;
    }

    if (typeof itemId === 'number') {
      
      setWishlistItems((prev) =>
        prev.filter((item) => !(item.id === itemId && item.selectedSize === selectedSize))
      );
      return;
    }

    if (!itemId || itemId.length !== 24 || !selectedSize) {
      console.warn('Invalid itemId or selectedSize');
      alert('Invalid item or size for removal.');
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/wishlist/${itemId}?size=${encodeURIComponent(selectedSize)}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        const errorText = await res.text();
        console.error('Remove wishlist failed:', errorText);
        alert('Failed to remove item from wishlist.');
        return;
      }

      setWishlistItems((prev) =>
        prev.filter((item) => !(item.id === itemId && item.selectedSize === selectedSize))
      );
    } catch (error) {
      console.error('Remove wishlist error:', error);
      alert('An error occurred while removing from wishlist.');
    }
  };

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, addToWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
