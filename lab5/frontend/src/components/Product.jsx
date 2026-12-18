const Product = ({ title, thumbnail, price, rating, description }) => {
  return (
    <div className="max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h2 className="line-clamp-1 text-lg font-semibold text-gray-900">
            {title}
          </h2>
          <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
            ★ {rating}
          </span>
        </div>

        <p className="mb-4 line-clamp-2 text-sm text-gray-600">{description}</p>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">${price}</span>
          <button
            type="button"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
