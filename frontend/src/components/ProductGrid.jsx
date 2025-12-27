import ProductCard from './ProductCard';

const ProductGrid = ({
  title,
  products,
  displayedProducts,
  showAll,
  onToggleShowAll,
  wishlistItems,
  onWishlistToggle,
  onAddToCart,
  onBuyNow,
  isLoggedIn,
  onLoginClick,
  showCustomToast,
  variant = "trending"
}) => {
  return (
    <>
      <div className="flex items-center mb-10">
        {variant === "hotDeal" ? (
          <div className="w-8 h-8 bg-red-600 rounded-lg mr-3 shadow-lg shadow-red-500/30 flex items-center justify-center text-white text-xs font-bold">SALE</div>
        ) : (
          <div className="w-8 h-8 bg-orange-600 rounded-lg mr-3 shadow-lg shadow-orange-500/30"></div>
        )}
        <h2 className="text-2xl font-bold text-gray-800 uppercase tracking-tight">
          {title}
          {variant === "hotDeal" && <span className="text-red-600 text-sm ml-2 font-medium">Flash Sale Ending Soon</span>}
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-16 mb-12">
        {displayedProducts.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            isWishlisted={wishlistItems.some(w => w.id === item.id)}
            onWishlistToggle={onWishlistToggle}
            onAddToCart={onAddToCart}
            onBuyNow={onBuyNow}
            isLoggedIn={isLoggedIn}
            onLoginClick={onLoginClick}
            showCustomToast={showCustomToast}
            variant={variant}
          />
        ))}
      </div>

      <div className="flex justify-center mb-24">
        <button 
          onClick={onToggleShowAll} 
          className={`bg-white border-2 ${variant === "hotDeal" ? "border-red-600 text-red-600 hover:bg-red-600" : "border-orange-600 text-orange-600 hover:bg-orange-600"} px-10 py-3 rounded-2xl font-black uppercase tracking-widest hover:text-white transition-all shadow-lg active:scale-95 flex items-center gap-2`}
        >
          {showAll ? "Show Less" : variant === "hotDeal" ? "See All Deals" : "See More Products"}
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-transform ${showAll ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </>
  );
};

export default ProductGrid;

