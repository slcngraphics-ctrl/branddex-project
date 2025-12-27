import { motion, AnimatePresence } from "framer-motion";

const ProductModal = ({
  showProductModal,
  selectedProduct,
  onClose,
  onBuyNow,
  isLoggedIn,
  onLoginClick
}) => {
  if (!showProductModal || !selectedProduct) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          exit={{ opacity: 0, scale: 0.95 }} 
          className="bg-white rounded-[32px] overflow-hidden max-w-lg w-full shadow-2xl relative"
        >
          <button 
            onClick={onClose} 
            className="absolute top-5 right-5 z-10 bg-white/90 p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          <div className="flex flex-col">
            <img src={selectedProduct.image} className="w-full h-72 object-cover" alt="" />
            <div className="p-8">
              <h2 className="text-2xl font-black text-gray-800 mb-2 uppercase">{selectedProduct.name}</h2>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-black text-orange-600">{selectedProduct.price}</span>
                <span className="bg-orange-100 text-orange-600 text-[10px] font-black px-2 py-1 rounded-lg uppercase">Special Offer</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                This {selectedProduct.name} is one of our top-rated items with {selectedProduct.reviews} positive reviews.
              </p>
              <button 
                onClick={() => {
                  if (!isLoggedIn) { 
                    onClose(); 
                    onLoginClick(); 
                  } else { 
                    onClose(); 
                    onBuyNow(selectedProduct); 
                  }
                }}
                className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-orange-600 transition-all shadow-lg shadow-gray-200"
              >
                Buy This Now
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProductModal;

