import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Screens/Home";
import RestaurantDetails from "./Screens/RestaurantDetails";
import Cart from "./Screens/Cart";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/res/:id" element={<RestaurantDetails />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
  );
};

export default App;