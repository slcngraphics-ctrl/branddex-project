import { motion } from "framer-motion";

const ProductCard = ({
  product,
  isWishlisted,
  onWishlistToggle,
  onAddToCart,
  onBuyNow,
  isLoggedIn,
  onLoginClick,
  showCustomToast,
  variant = "trending" // "trending" or "hotDeal"
}) => {
  const buttonColor = variant === "hotDeal" ? "bg-red-600" : "bg-orange-600";
  const hoverColor = variant === "hotDeal" ? "hover:text-red-600" : "hover:text-orange-600";

  return (
    <motion.div 
      layout 
      initial={{ opacity: 0, scale: 0.9 }} 
      animate={{ opacity: 1, scale: 1 }} 
      className="bg-white rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 group"
    >
      <div className="h-56 bg-gray-100 relative overflow-hidden rounded-t-3xl">
        <button
          onClick={() => {
            const isExist = isWishlisted;
            if (isExist) {
              onWishlistToggle(product, false);
            } else {
              onWishlistToggle(product, true);
              showCustomToast("Wishlist Updated", variant === "hotDeal" ? "Item saved to favorites!" : "Item saved for later!", "wishlist");
            }
          }}
          className="absolute top-3 right-3 z-20 bg-white/80 backdrop-blur-md p-2 rounded-full transition-all shadow-sm active:scale-90 group/wish"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-5 w-5 transition-all duration-300 ${
              isWishlisted
                ? 'fill-red-500 text-red-500 stroke-red-500'
                : 'fill-none text-gray-400 group-hover/wish:text-red-500'
            }`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className={`absolute top-3 left-3 ${variant === "hotDeal" ? "bg-red-600" : "bg-gray-900"} text-white text-[10px] font-black px-2 py-1 rounded-lg z-10`}>
          {product.discount}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1 mb-1">
          <div className="flex text-orange-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <span className="text-[10px] font-bold text-gray-800">{product.rating}</span>
          <span className="text-[10px] text-gray-400">({product.reviews})</span>
        </div>
        <h3 className={`text-sm font-bold text-gray-700 ${hoverColor} transition truncate uppercase leading-tight`}>
          {product.name}
        </h3>
        
        {variant === "hotDeal" ? (
          <div className="flex flex-col mt-2">
            <span className="text-xs text-gray-400 line-through leading-none">{product.oldPrice}</span>
            <span className="text-xl font-black text-red-600 tracking-tighter">{product.price}</span>
          </div>
        ) : (
          <div className="mt-2 text-xl font-black text-gray-900 tracking-tighter">{product.price}</div>
        )}

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => {
              onAddToCart(product);
              showCustomToast("Bag Updated", "Item added to your cart!", "cart");
            }}
            className="bg-gray-100 text-gray-700 p-2.5 rounded-xl hover:bg-gray-200 transition-colors active:scale-95 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>

          <button
            onClick={() => {
              if (!isLoggedIn) {
                onLoginClick();
              } else {
                onBuyNow(product);
              }
            }}
            className={`flex-1 ${buttonColor} text-white py-2.5 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-gray-900 transition-all shadow-md active:scale-95`}
          >
            {variant === "hotDeal" ? "Claim Deal" : "Buy Now"}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;

