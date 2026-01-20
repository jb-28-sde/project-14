import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, UtensilsCrossed } from "lucide-react";
import { useSelector } from "react-redux";

const Navbar = () => {
  const cartData = useSelector((store) => store.app.cart);
  const cartItems = Object.values(cartData);

  return (
    <nav className="sticky top-0 z-50 w-full bg-gradient-to-r from-white via-gray-50 to-white backdrop-blur-xl border-b border-gray-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg shadow-orange-500/30">
              <UtensilsCrossed className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-gray-900">
              Food<span className="text-orange-500">Geeky</span>
            </span>
          </Link>

          <Link
            to="/cart"
            className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white/70 ring-1 ring-gray-200 backdrop-blur-md transition-all duration-300 hover:ring-orange-300 hover:shadow-xl hover:shadow-orange-200/50"
          >
            <ShoppingCart className="h-6 w-6 text-gray-800" />
            <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-xs font-bold text-white shadow-md shadow-orange-500/40">
              {cartItems.length}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
