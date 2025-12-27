import { motion } from "framer-motion";
import brandLogo from '../assets/Copilot_20251226_120529.png';

const LoadingScreen = () => {
  return (
    <motion.div 
      key="loader" 
      initial={{ opacity: 1 }} 
      exit={{ opacity: 0, transition: { duration: 0.8 } }} 
      className="fixed inset-0 z-[100] bg-gray-900 flex flex-col justify-center items-center"
    >
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }} 
        animate={{ scale: [0.5, 1.1, 1], opacity: 1 }} 
        transition={{ duration: 1 }} 
        className="flex items-center"
      >
        <img src={brandLogo} alt="Logo" className="h-20 w-auto" />
        <span className="text-5xl font-black text-white ml-2 tracking-tighter">
          Brand<span className="text-orange-600">dex</span>
        </span>
      </motion.div>
      
      <motion.div 
        className="w-48 h-1 bg-gray-800 mt-6 rounded-full overflow-hidden" 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 0.5 }}
      >
        <motion.div 
          className="h-full bg-orange-600" 
          initial={{ width: "0%" }} 
          animate={{ width: "100%" }} 
          transition={{ duration: 1.5, ease: "easeInOut", delay: 0.7 }} 
        />
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;

