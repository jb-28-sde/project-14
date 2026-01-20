import React, { useState } from "react";
import { useGetRestaurantDetails } from "../Hooks";
import { Star, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const RESTAURANT_IMAGES = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1476224484751-18e7c1bb0967?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=60",
];

const SAFE_FALLBACK =
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=60";

const RestaurantGrid = () => {
  const restaurants = useGetRestaurantDetails();

  if (!restaurants)
    return (
      <div className="flex h-[50vh] items-center justify-center text-lg font-semibold text-gray-500">
        Loading premium dining experiences...
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="mb-10 text-3xl font-extrabold tracking-tight text-gray-900">
        Curated Restaurants Near You
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {restaurants.map((res, index) => (
          <RestaurantCard
            key={res.id}
            restaurant={res}
            fallbackIndex={index}
          />
        ))}
      </div>
    </div>
  );
};

export default RestaurantGrid;

const RestaurantCard = ({ restaurant, fallbackIndex }) => {
  const fallbackImage =
    RESTAURANT_IMAGES[fallbackIndex % RESTAURANT_IMAGES.length];

  const [image, setImage] = useState(
    restaurant.image_url || fallbackImage
  );
  const [hasError, setHasError] = useState(false);

  const { id, name, rating, cuisine, address } = restaurant;

  return (
    <div className="group relative rounded-3xl bg-white/70 backdrop-blur-xl border border-gray-200/60 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
      <div className="relative h-52 overflow-hidden">
        <img
          src={image}
          alt={name}
          onError={() => {
            if (!hasError) {
              setHasError(true);
              setImage(fallbackImage);
            } else {
              setImage(SAFE_FALLBACK);
            }
          }}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
        <div className="absolute top-4 right-4 flex items-center gap-1 rounded-xl bg-white/90 px-3 py-1.5 text-sm font-bold text-gray-900 shadow-lg backdrop-blur-md">
          <Star className="h-4 w-4 fill-orange-500 text-orange-500" />
          {rating}
        </div>
      </div>

      <div className="p-5">
        <h3 className="mb-1 truncate text-lg font-extrabold text-gray-900">
          {name}
        </h3>

        <p className="mb-3 text-sm font-semibold tracking-wide text-orange-600">
          {cuisine}
        </p>

        <div className="flex items-center gap-2 text-gray-500">
          <MapPin className="h-4 w-4 shrink-0" />
          <p className="truncate text-xs">{address}</p>
        </div>

        <Link to={`/res/${id}`}>
          <button className="mt-5 w-full rounded-xl bg-gradient-to-r from-gray-900 to-gray-700 py-2.5 text-sm font-bold tracking-wide text-white transition-all duration-300 hover:from-orange-500 hover:to-orange-600 hover:shadow-lg hover:shadow-orange-500/30">
            Explore Menu
          </button>
        </Link>
      </div>
    </div>
  );
};
