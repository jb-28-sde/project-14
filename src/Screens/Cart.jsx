import React from "react";
import Navbar from "../Components/Navbar";
import { useSelector, useDispatch } from "react-redux";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { addToCart, decreseQuantity, removeItem } from "../Store/appSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const cartData = useSelector((store) => store.app.cart);
  const cartItems = Object.values(cartData);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const deliveryFee = subtotal > 0 ? 5.0 : 0;
  const total = subtotal + deliveryFee;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-orange-50/40 to-white">
        <Navbar />
        <div className="flex flex-col items-center justify-center mt-24 px-4 text-center">
          <div className="mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] ring-1 ring-gray-200">
            <ShoppingBag className="h-14 w-14 text-orange-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900">
            Your cart is empty
          </h2>
          <p className="mt-3 max-w-md text-gray-500">
            Discover premium restaurants and add something delicious to your cart.
          </p>
          <Link
            to="/"
            className="mt-10 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 px-10 py-4 text-sm font-extrabold tracking-wide text-white shadow-xl shadow-orange-300/40 transition-all hover:-translate-y-0.5 hover:shadow-orange-400/60"
          >
            Explore Restaurants
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 pb-24">
      <Navbar />

      <div className="mx-auto max-w-6xl px-6 pt-10">
        <h1 className="mb-10 text-4xl font-black tracking-tight text-gray-900">
          Secure Checkout
        </h1>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.item_id}
                className="flex items-center gap-6 rounded-3xl bg-white/80 p-5 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] ring-1 ring-gray-200/60 transition-all hover:-translate-y-1"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-28 w-28 rounded-2xl object-cover bg-gray-100"
                />

                <div className="flex-1">
                  <h3 className="text-lg font-extrabold text-gray-900">
                    {item.name}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-sm text-gray-400">
                    {item.description}
                  </p>
                  <p className="mt-2 text-lg font-black text-orange-600">
                    ${item.price.toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white px-3 py-2 ring-1 ring-gray-200 shadow-sm">
                  <button
                    onClick={() => dispatch(decreseQuantity(item))}
                    className="rounded-lg p-1.5 text-gray-500 transition-all hover:bg-gray-100"
                  >
                    <Minus className="h-4 w-4" />
                  </button>

                  <span className="w-5 text-center text-sm font-bold text-gray-800">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => dispatch(addToCart(item))}
                    className="rounded-lg p-1.5 text-orange-500 transition-all hover:bg-orange-50"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  onClick={() => dispatch(removeItem(item))}
                  className="rounded-xl p-2 text-gray-300 transition-colors hover:text-red-500"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-[32px] bg-white/80 p-8 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.12)] ring-1 ring-gray-200/60">
              <h2 className="mb-8 text-2xl font-extrabold text-gray-900">
                Order Summary
              </h2>

              <div className="space-y-5 border-b border-dashed border-gray-300 pb-8">
                <div className="flex justify-between text-gray-600">
                  <span>Items Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-green-600">
                  <span>Promotions</span>
                  <span>-$0.00</span>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <span className="text-lg font-bold text-gray-800">Total</span>
                <span className="text-3xl font-black text-gray-900">
                  ${total.toFixed(2)}
                </span>
              </div>

              <button className="mt-10 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-gray-900 to-gray-700 py-4 text-sm font-extrabold tracking-wide text-white shadow-xl transition-all hover:from-orange-500 hover:to-orange-600 hover:shadow-orange-500/40 active:scale-95">
                Place Order
                <ArrowRight className="h-5 w-5" />
              </button>

              <p className="mt-5 text-center text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Encrypted Payments • Trusted Checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
