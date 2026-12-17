import React from "react";

const Product = ({ title, thumbnail, price, rating, description }) => {
  return (
    <div className="max-w-sm rounded-xl overflow-hidden shadow-md bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <img className="w-full h-48 object-cover" src={thumbnail} alt={title} />
      <div className="p-5 flex flex-col flex-grow">
        <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
          {title}
        </h2>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
          {description}
        </p>
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <p className="text-xl font-bold text-gray-900">${price.toFixed(2)}</p>
          <p className="text-sm font-medium text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
            ★ {rating}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Product;
