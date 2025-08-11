import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { WishlistProvider } from './Contexts/WishlistContext';
import { CartProvider } from './Contexts/CartContext';  

import { AuthProvider } from './Contexts/AuthContext'; 
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
   <BrowserRouter>
   <AuthProvider>
     <WishlistProvider>
       <CartProvider>

         <App />
       </CartProvider>
     </WishlistProvider>
     </AuthProvider>
   </BrowserRouter>
);
