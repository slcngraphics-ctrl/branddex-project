import { motion } from "framer-motion";

const UserDropdown = ({ 
  userName, 
  onAccountClick, 
  onOrdersClick, 
  onLogoutClick 
}) => {
  return (
    <div className="relative group ml-2"> 
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-3 bg-white border border-gray-100 p-1.5 pr-4 rounded-2xl cursor-pointer shadow-sm hover:shadow-md transition-all"
      >
        <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-orange-200 uppercase">
          {userName.charAt(0)}
        </div>
        
        <div className="hidden lg:block">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Welcome</p>
          <p className="text-sm font-bold text-gray-800">{userName}</p>
        </div>

        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-gray-400 group-hover:rotate-180 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>

      <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-[24px] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] border border-gray-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-[500] overflow-hidden">
        <div className="p-2 space-y-1">
          <button 
            onClick={onAccountClick}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-orange-50 rounded-xl transition-colors group/item"
          >
            <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center group-hover/item:bg-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <span className="text-sm font-bold text-gray-700">My Account</span>
          </button>

          <button 
            onClick={onOrdersClick}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-orange-50 rounded-xl transition-colors group/item"
          >
            <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center group-hover/item:bg-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <span className="text-sm font-bold text-gray-700">My Orders</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-orange-50 rounded-xl transition-colors group/item">
            <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center group-hover/item:bg-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
            </div>
            <span className="text-sm font-bold text-gray-700">Payments</span>
          </button>

          <div className="h-[1px] bg-gray-100 my-1 mx-3" />

          <button 
            onClick={onLogoutClick}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 rounded-xl transition-colors group/logout text-red-600"
          >
            <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center group-hover/logout:bg-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </div>
            <span className="text-sm font-black uppercase tracking-widest">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDropdown;

