import { motion } from "framer-motion";
import toast from 'react-hot-toast';

export const showCustomToast = (title, message, iconType) => {
  toast.custom((t) => (
    <motion.div
      initial={{ opacity: 0, y: 50, x: 20 }}
      animate={{ opacity: t.visible ? 1 : 0, y: t.visible ? 0 : 20, x: 0 }}
      exit={{ opacity: 0, y: 20, x: 20 }}
      className="max-w-sm w-full bg-orange-600/60 backdrop-blur-md shadow-2xl rounded-none pointer-events-auto flex border border-white/10"
    >
      <div className="flex-1 w-0 p-4">
        <div className="flex items-center">
          <div className="flex-shrink-0 text-white">
            {iconType === 'wishlist' ? (
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="square" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            ) : iconType === 'cart' ? (
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="square" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            ) : (
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="square" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            )}
          </div>
          <div className="ml-4 flex-1">
            <p className="text-[10px] font-black text-white/90 uppercase tracking-[0.3em]">{title}</p>
            <p className="mt-1 text-base font-bold text-white uppercase tracking-tighter">{message}</p>
          </div>
        </div>
      </div>
      <div className="flex border-l border-white/10">
        <button 
          onClick={() => toast.dismiss(t.id)} 
          className="w-full px-6 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all active:scale-90"
        >
          <span className="text-xl font-light">✕</span>
        </button>
      </div>
    </motion.div>
  ), { 
    position: 'bottom-right',
    duration: 4000
  });
};

export default showCustomToast;

