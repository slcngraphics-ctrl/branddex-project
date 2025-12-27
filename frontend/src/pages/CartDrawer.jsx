import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CartDrawer = ({ isOpen, onClose, cartItems, onRemove }) => {
  // මුළු මුදල ගණනය කිරීම
  const totalPrice = cartItems.reduce((sum, item) => {
    const priceValue = typeof item.price === 'string' 
      ? parseFloat(item.price.replace(/[^\d.]/g, '')) 
      : item.price;
    return sum + priceValue;
  }, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop (පිටුපස අඳුරු කරන කොටස) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[4000]"
          />

          {/* Cart Side Panel */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-[450px] bg-white shadow-[-20px_0_50px_rgba(0,0,0,0.1)] z-[4001] flex flex-col"
          >
            {/* Header */}
            <div className="p-8 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-gray-900 tracking-tight">MY CART</h2>
                <p className="text-xs font-bold text-orange-600 tracking-widest uppercase mt-1">
                  {cartItems.length} Items Selected
                </p>
              </div>
              <button onClick={onClose} className="p-3 hover:bg-gray-100 rounded-2xl transition-all">
                <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length > 0 ? (
                cartItems.map((item, idx) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={item.id || idx}
                    className="group bg-white rounded-[28px] p-4 border border-gray-100 shadow-sm flex gap-4"
                  >
                    <div className="w-24 h-24 bg-gray-50 rounded-[20px] overflow-hidden flex-shrink-0">
                      <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-black text-gray-800 text-sm leading-tight uppercase mb-1">{item.name}</h3>
                        <p className="text-orange-600 font-black text-lg">Rs. {item.price.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <button 
                          onClick={() => onRemove(idx)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-2 bg-gray-50 rounded-xl"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <p className="font-black uppercase tracking-widest text-sm">Your cart is empty</p>
                </div>
              )}
            </div>

            {/* Summary & Checkout Button */}
            {cartItems.length > 0 && (
              <div className="p-8 bg-gray-900 rounded-t-[40px]">
                <div className="flex justify-between items-end mb-6">
                  <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Total Amount</p>
                  <p className="text-white text-3xl font-black">Rs. {totalPrice.toLocaleString()}</p>
                </div>
                <button className="w-full bg-orange-600 hover:bg-orange-500 text-white py-5 rounded-[24px] font-black uppercase tracking-widest text-sm transition-all active:scale-95 shadow-xl shadow-orange-900/20">
                  Secure Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;