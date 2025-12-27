import { motion, AnimatePresence } from "framer-motion";

const WishlistDrawer = ({
  showWishlist,
  wishlistItems,
  onClose,
  onRemoveItem,
  onAddToCart
}) => {
  return (
    <AnimatePresence>
      {showWishlist && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }} 
          className="fixed inset-0 z-[500] flex justify-end"
        >
          <div 
            className="absolute inset-0 bg-black/20 backdrop-blur-[8px]" 
            onClick={onClose}
          ></div>

          <motion.div 
            initial={{ x: "100%" }} 
            animate={{ x: 0 }} 
            exit={{ x: "100%" }} 
            transition={{ type: "spring", damping: 30, stiffness: 200 }} 
            className="bg-white w-full max-w-md h-full relative z-10 shadow-[-20px_0_50px_rgba(0,0,0,0.1)] flex flex-col"
          >
            <div className="p-8 border-b border-gray-50 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-black uppercase tracking-[-0.05em] text-gray-900 leading-none">
                  Wishlist <span className="text-orange-600 ml-1">[{wishlistItems.length}]</span>
                </h2>
                <div className="flex items-center gap-2 mt-2">
                  <span className="h-[2px] w-4 bg-orange-500"></span>
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.3em]">Saved Favorites</p>
                </div>
              </div>
              <button 
                onClick={onClose} 
                className="group relative p-3 bg-gray-50 hover:bg-black rounded-full transition-all duration-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-900 group-hover:text-white group-hover:rotate-90 transition-all duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
              {wishlistItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-20">
                  <svg className="w-20 h-20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <p className="font-black uppercase tracking-[0.2em] text-xs text-center">No favorites yet</p>
                </div>
              ) : (
                wishlistItems.map((item, idx) => {
                  const cleanPrice = typeof item.price === 'string' 
                    ? parseInt(item.price.replace(/\D/g, ''), 10) 
                    : parseInt(item.price, 10);

                  return (
                    <motion.div 
                      layout
                      key={idx} 
                      className="flex items-center gap-5 group"
                    >
                      <div className="w-20 h-24 bg-gray-100 rounded-2xl overflow-hidden relative shadow-sm flex-shrink-0">
                        <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-[13px] font-extrabold uppercase tracking-tight text-gray-800 leading-tight truncate">
                          {item.name}
                        </h3>
                        <p className="text-lg font-black text-gray-900 mt-1">
                          Rs. {cleanPrice ? cleanPrice.toLocaleString() : "0"}.00
                        </p>
                        
                        <div className="flex gap-4 mt-3">
                          <button 
                            onClick={() => onAddToCart(item)}
                            className="text-[10px] font-black uppercase tracking-widest bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-all duration-300 active:scale-95"
                          >
                            Add to Cart
                          </button>
                          <button 
                            onClick={() => onRemoveItem(idx)}
                            className="text-[10px] font-black uppercase tracking-widest text-gray-300 hover:text-red-500 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            <div className="p-8 border-t border-gray-50 bg-gray-50/30">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] text-center">
                Your Premium Picks
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WishlistDrawer;

