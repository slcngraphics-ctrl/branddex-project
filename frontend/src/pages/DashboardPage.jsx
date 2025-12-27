import React, { useState, useEffect } from 'react';

const DashboardPage = ({ onClose, userEmail, userName, userPhoto, setIsLoggedIn, onOpenSupport }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // --- නම සහ අකුර සැකසීම ---
  const rawName = typeof userName === 'string' && userName.trim() !== "" 
                  ? userName 
                  : (userEmail?.split('@')[0] || "User");

  const displayUserName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
  
  // නමේ මුල් අකුර සැකසීම
  const firstLetter = displayUserName.charAt(0).toUpperCase();

  const stats = [
    { label: 'Unpaid', val: '0', color: 'from-orange-400 to-red-500', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m4 0h1" /></svg>
    )},
    { label: 'To Ship', val: '2', color: 'from-blue-400 to-indigo-500', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
    )},
    { label: 'Shipped', val: '1', color: 'from-green-400 to-emerald-500', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1m-6 0a1 1 0 001-1" /></svg>
    )},
    { label: 'To Review', val: '5', color: 'from-purple-400 to-pink-500', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-1.25 1.817-2.013 1.27l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.763.547-2.312-.348-2.012-1.27l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
    )}
  ];

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-white z-[5000] flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-gray-100 border-t-orange-600 rounded-full animate-spin"></div>
        <p className="mt-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">SYNCING YOUR PROFILE...</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gray-50 z-[3000] overflow-y-auto font-sans animate-in fade-in duration-500">
      
      {/* --- BACKGROUND ANIMATIONS --- */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-orange-200/30 rounded-full blur-[120px] animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-100/40 rounded-full blur-[120px] animate-bounce [animation-duration:10s] pointer-events-none"></div>

      {/* --- HEADER --- */}
      <div className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50 p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-all active:scale-90">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <h1 className="text-xl font-black text-gray-900 tracking-tight uppercase italic">Brand<span className="text-orange-600">Dex</span></h1>
        </div>
        <button onClick={() => { setIsLoggedIn(false); onClose(); }} className="bg-gray-900 text-white px-5 py-2 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-red-600 transition-all active:scale-95 shadow-lg">Logout</button>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6 relative z-10">
        
        {/* --- USER PROFILE CARD (CLEANED) --- */}
        <div className="bg-white p-8 rounded-[40px] shadow-xl shadow-gray-200/50 border border-white flex flex-col md:flex-row items-center gap-6 mt-4 hover:shadow-2xl transition-shadow duration-500">
          
          <div className="w-28 h-28 bg-gradient-to-br from-orange-500 to-red-600 rounded-[35px] flex items-center justify-center text-white text-4xl font-black shadow-2xl relative group overflow-hidden">
            
            {/* Logic: Photo එකක් තියෙනවා නම් ඒක background එකේ පේනවා, හැබැයි alt text එක හිස් (alt="") */}
            {userPhoto && (
              <img 
                src={userPhoto} 
                alt="" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60" 
              />
            )}

            {/* අකුර හැමවිටම පෙන්වයි */}
            <span className="relative z-10 drop-shadow-xl select-none pointer-events-none">{firstLetter}</span>

            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
            
            {/* කැරකෙන Border එක */}
            <div className="absolute inset-0 border-2 border-dashed border-white/40 rounded-[35px] animate-[spin_10s_linear_infinite] pointer-events-none"></div>
          </div>

          <div className="text-center md:text-left flex-1">
            <p className="text-[10px] font-black text-orange-600 uppercase tracking-[0.3em] mb-1 animate-pulse">Official Member</p>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">{displayUserName}</h2>
            <p className="text-sm font-bold text-gray-400 mt-1">{userEmail}</p>
          </div>
        </div>

        {/* --- STATS GRID --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-[32px] border border-gray-50 flex flex-col items-center group hover:scale-105 transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer">
              <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:rotate-12 transition-transform`}>
                {stat.icon}
              </div>
              <p className="text-2xl font-black text-gray-900">{stat.val}</p>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* --- MENU LIST --- */}
        <div className="bg-white rounded-[35px] border border-gray-100 shadow-sm overflow-hidden divide-y divide-gray-50">
          {['My Orders', 'Shipping Addresses', 'Payment Methods', 'Vouchers'].map((item, i) => (
            <button key={i} className="w-full p-6 flex justify-between items-center hover:bg-orange-50/50 transition-all group">
              <span className="text-gray-800 font-black text-xs uppercase tracking-widest">{item}</span>
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
              </div>
            </button>
          ))}
        </div>

        {/* --- SUPPORT CARD --- */}
        <button 
          onClick={onOpenSupport}
          className="w-full bg-orange-600 rounded-[35px] p-8 text-white flex justify-between items-center shadow-2xl shadow-orange-200 relative overflow-hidden group active:scale-[0.98] transition-all"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32 group-hover:scale-150 transition-transform duration-1000"></div>
          
          <div className="relative z-10 text-left">
            <div className="flex items-center gap-2 mb-2">
               <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
               <p className="text-[10px] font-black text-orange-100 uppercase tracking-[0.2em]">Support Online</p>
            </div>
            <h4 className="text-xl font-black uppercase tracking-tighter">Help Center</h4>
            <p className="text-xs font-bold text-orange-100/80 mt-1">Chat with our team 24/7</p>
          </div>
          
          <div className="relative z-10 bg-white text-orange-600 w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl group-hover:translate-x-2 transition-transform">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </div>
        </button>

      </div>
    </div>
  );
};

export default DashboardPage;