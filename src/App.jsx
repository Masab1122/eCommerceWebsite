import React from "react";
import Home from "./components/pageComp/homeComp/Home";
import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import Shop from "./components/pageComp/shopComp/Shop";
import { CartProvider } from "./context/CartContext";
import Contact from "./components/pageComp/contactPage/Contact";
import ProductDetail from "./components/pageComp/productDetail/ProductDetail.jsx";
import CartProd from "./components/pageComp/cartComp/CartProd.jsx";
import CheckOut from "./components/pageComp/checkOut/CheckOut.jsx";
import ProductComparision from "./components/pageComp/ProductComparision/ProductComparision.jsx";

function App() {
  return (
    <div>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home/shop" element={<Shop />} />
            <Route path="/home/contact" element={<Contact />} />
            <Route path="/home/shop/:productId" element={<ProductDetail />} />
            <Route path="/shop/cart" element={<CartProd />} />
            <Route path="/cart/checkout" element={<CheckOut />} />
            <Route path="/shop/Comparision" element={<ProductComparision />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </div>
  );
}

export default App;
