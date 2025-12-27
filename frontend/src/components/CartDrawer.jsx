import { motion, AnimatePresence } from "framer-motion";

const CartDrawer = ({
  showCart,
  cartItems,
  isLoggedIn,
  onClose,
  onRemoveItem,
  onCheckout,
  onLoginClick
}) => {
  const totalAmount = cartItems.reduce((sum, item) => {
    const cleanPrice = typeof item.price === 'string' 
      ? parseInt(item.price.replace(/\D/g, ''), 10) 
      : parseInt(item.price, 10);
    return sum + (cleanPrice || 0);
  }, 0);

  return (
    <AnimatePresence>
      {showCart && (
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
                  Cart <span className="text-orange-600 ml-1">[{cartItems.length}]</span>
                </h2>
                <div className="flex items-center gap-2 mt-2">
                  <span className="h-[2px] w-4 bg-orange-500"></span>
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.3em]">Secure Checkout</p>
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
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-20">
                  <svg className="w-20 h-20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <p className="font-black uppercase tracking-[0.2em] text-xs">Nothing Found</p>
                </div>
              ) : (
                cartItems.map((item, idx) => {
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
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-all"></div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-extrabold uppercase tracking-tight text-gray-800 leading-tight truncate">
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-lg font-black text-gray-900">
                            Rs. {cleanPrice ? cleanPrice.toLocaleString() : "0"}.00
                          </span>
                        </div>
                        <button 
                          onClick={() => onRemoveItem(idx)}
                          className="mt-2 text-[10px] font-black uppercase text-gray-300 hover:text-red-500 tracking-widest transition-colors flex items-center gap-1"
                        >
                          Remove Item
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-8 bg-gray-50/50 backdrop-blur-md border-t border-gray-100">
                <div className="space-y-3 mb-8">
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    <span>Total Summary</span>
                    <span>(Tax Inc.)</span>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-bold text-gray-400 mb-1">Total Amount</span>
                    <span className="text-4xl font-black tracking-tighter text-gray-900 leading-none">
                      Rs. {totalAmount.toLocaleString()}.00
                    </span>
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    if (!isLoggedIn) {
                      onClose();
                      onLoginClick();
                    } else {
                      onCheckout();
                    }
                  }}
                  className="w-full bg-gray-900 text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] hover:bg-orange-600 transition-all duration-500 shadow-2xl active:scale-[0.98]"
                >
                  Confirm Checkout
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;

