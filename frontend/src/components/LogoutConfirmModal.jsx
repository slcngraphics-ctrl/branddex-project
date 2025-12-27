import { motion, AnimatePresence } from "framer-motion";

const LogoutConfirmModal = ({
  showLogoutConfirm,
  onClose,
  onConfirm
}) => {
  return (
    <AnimatePresence>
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-gray-950/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-white p-8 rounded-[32px] shadow-2xl relative z-10 max-w-sm w-full text-center"
          >
            <h3 className="text-xl font-black mb-4 uppercase tracking-tighter">Confirm Logout</h3>
            <p className="text-[10px] text-gray-400 mb-6 font-black uppercase tracking-widest">Are you sure you want to end your session?</p>
            <div className="flex gap-3">
              <button onClick={onClose} className="flex-1 py-4 bg-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-200 transition-all">Cancel</button>
              <button onClick={onConfirm} className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all shadow-lg shadow-red-200">Logout</button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LogoutConfirmModal;

