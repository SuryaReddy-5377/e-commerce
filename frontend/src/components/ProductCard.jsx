export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      <img src={product.image} alt={product.name} className="h-56 w-full object-cover" />
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">{product.category}</span>
          <h3 className="text-lg font-bold text-gray-900 mt-3 line-clamp-1">{product.name}</h3>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
        </div>
        <div className="mt-5">
          <div className="text-2xl font-black text-gray-900 mb-4">${product.price}</div>
          <button onClick={() => onAddToCart(product)} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl transition-colors shadow-sm">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}