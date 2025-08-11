 import React from 'react';
 import { useWishlist } from '../../Contexts/WishlistContext';
 import { useCart } from '../../Contexts/CartContext';
 import { FaTrash } from 'react-icons/fa';

const WishlistPage = () => {
   const { wishlistItems, removeFromWishlist } = useWishlist();
   const { addToCart } = useCart();

   
   const handleAddToCart = async (item) => {
     const productId = item._id || item.id || item.productId;

     if (!productId) {
       console.warn(' Missing productId in wishlist item:', item);
       return;
     }

     const selectedSize = Array.isArray(item.selectedSize)
       ? item.selectedSize[0]
       : item.selectedSize || 'Free Size';

     try {
       
       await addToCart({
         ...item,
         productId,
         selectedSize,
         quantity: item.quantity || 1,
       });

     
      await removeFromWishlist(productId, selectedSize);

       console.log(' Moved to cart:', productId, selectedSize);
     } catch (err) {
       console.error(' Failed to move item to cart:', err);
     }
   };

   return (
     <div style={{ padding: '20px' }}>
       <h2>My Wishlist</h2>
       {wishlistItems.length === 0 ? (
         <p>Your wishlist is empty.</p>
       ) : (
         <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
           {wishlistItems.map((item, index) => {
             const productId = item._id || item.id || item.productId;
             const selectedSize = Array.isArray(item.selectedSize)
               ? item.selectedSize[0]
               : item.selectedSize || 'Free Size';

             return (
               <div
                 key={`${productId}-${selectedSize}-${index}`}
                 style={{
                   width: '240px',
                   borderRadius: '12px',
                   boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                   overflow: 'hidden',
                   position: 'relative',
                   backgroundColor: '#fff',
                 }}
               >
                 {}
                 <div
                   onClick={() => removeFromWishlist(productId, selectedSize)}
                   style={{
                     position: 'absolute',
                     top: '10px',
                     right: '10px',
                     backgroundColor: '#f2f2f2',
                     borderRadius: '50%',
                     padding: '6px',
                     cursor: 'pointer',
                   }}
                   title="Remove from wishlist"
                 >
                   <FaTrash size={16} />
                 </div>

                
                 <img
                   src={item.image || '/images/placeholder.jpg'}
                   alt={item.title}
                   style={{ width: '100%', height: '320px', objectFit: 'cover' }}
                 />

                
                 <button
                   style={{
                     width: '100%',
                     backgroundColor: '#d61f5a',
                     color: '#fff',
                     padding: '10px',
                     fontWeight: 'bold',
                     border: 'none',
                     cursor: 'pointer',
                   }}
                   onClick={() => handleAddToCart(item)}
                 >
                   Add to Bag
                 </button>

                 
                 <div style={{ padding: '10px' }}>
                   <h4 style={{ margin: '5px 0', fontWeight: 'bold' }}>{item.brand}</h4>
                   <p style={{ margin: '5px 0', fontSize: '14px', color: '#555' }}>
                     {item.title}
                   </p>
                   <p style={{ fontSize: '13px', color: '#444' }}>
                     Size: <strong>{selectedSize}</strong>
                   </p>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                     <span style={{ fontWeight: 'bold' }}>₹{item.price}</span>
                     {item.originalPrice && (
                       <>
                         <span
                           style={{
                             textDecoration: 'line-through',
                             color: '#888',
                             fontSize: '13px',
                           }}
                         >
                           ₹{item.originalPrice}
                         </span>
                         <span style={{ color: 'green', fontSize: '13px' }}>
                           {item.discountPercent ||
                             Math.round(
                               ((item.originalPrice - item.price) /
                                 item.originalPrice) *
                                 100
                             )}
                           % Off
                         </span>
                       </>
                     )}
                   </div>
                 </div>
               </div>
             );
           })}
         </div>
       )}
     </div>
   );
 };

 export default WishlistPage;





