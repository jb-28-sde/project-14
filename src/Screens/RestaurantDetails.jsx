import React from "react";
import { useParams, Link } from "react-router-dom";
import { useGetRestaurantDetails } from "../Hooks";
import { Star, Clock, Plus, MapPin, BadgePercent } from "lucide-react";
import Navbar from "../Components/Navbar";
import { useDispatch } from "react-redux";
import { addToCart } from "../Store/appSlice";

const RestaurantDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const allRestaurantData = useGetRestaurantDetails();
  const restaurant = allRestaurantData?.find((res) => res.id === id);

  const handleAdd = (item) => {
    dispatch(addToCart(item));
  };

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-orange-50 to-white">
        <Navbar />
        <div className="mt-28 flex flex-col items-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Restaurant not found
          </h2>
          <Link
            to="/"
            className="mt-6 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-3 text-sm font-bold text-white shadow-xl hover:shadow-orange-400/50"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 pb-28">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 pt-10">
        <div className="relative overflow-hidden rounded-[36px] bg-white/80 p-8 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.12)] ring-1 ring-gray-200/60 md:p-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row">
            <div>
              <h1 className="text-4xl font-black tracking-tight text-gray-900 md:text-5xl">
                {restaurant.name}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm font-medium text-gray-500">
                <span className="rounded-full bg-orange-50 px-4 py-1.5 font-bold text-orange-600">
                  {restaurant.cuisine}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {restaurant.address}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-4 md:flex-col md:items-end">
              <div className="flex items-center gap-1 rounded-2xl bg-green-600 px-4 py-2 text-white shadow-lg">
                <Star className="h-5 w-5 fill-white" />
                <span className="text-xl font-black">{restaurant.rating}</span>
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Trusted by food lovers
              </span>
            </div>
          </div>

          <div className="mt-10 flex gap-10 border-t border-dashed border-gray-200 pt-8">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-orange-100 p-3">
                <Clock className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-gray-400">
                  Delivery Time
                </p>
                <p className="text-sm font-extrabold text-gray-800">
                  25–35 Minutes
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-full bg-blue-100 p-3">
                <BadgePercent className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-gray-400">
                  Special Offer
                </p>
                <p className="text-sm font-extrabold text-gray-800">
                  FREE50 Available
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-16">
          <div className="mb-10 flex items-baseline gap-4 border-b border-gray-200 pb-5">
            <h2 className="text-3xl font-black text-gray-900">Menu</h2>
            <span className="text-sm font-medium italic text-gray-400">
              {restaurant.menu.length} curated dishes
            </span>
          </div>

          <div className="space-y-8">
            {restaurant.menu.map((item) => (
              <div
                key={item.item_id}
                className="group flex flex-col gap-6 rounded-3xl bg-white/80 p-6 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] ring-1 ring-gray-200/60 transition-all hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(0,0,0,0.12)] md:flex-row"
              >
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-green-500 ring-2 ring-green-100"></span>
                    <h3 className="text-2xl font-extrabold text-gray-900 transition-colors group-hover:text-orange-600">
                      {item.name}
                    </h3>
                  </div>
                  <p className="mb-3 text-xl font-black text-orange-600">
                    ${item.price}
                  </p>
                  <p className="max-w-lg text-sm leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                </div>

                <div className="relative shrink-0">
                  <div className="h-44 w-44 overflow-hidden rounded-3xl">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-125"
                    />
                  </div>
                  <button
                    onClick={() => handleAdd(item)}
                    className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-2xl bg-white px-10 py-3 text-sm font-black text-green-600 shadow-xl ring-1 ring-gray-200 transition-all hover:bg-green-50 active:scale-95"
                  >
                    ADD
                    <Plus className="h-4 w-4 stroke-[3px]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default RestaurantDetails;
