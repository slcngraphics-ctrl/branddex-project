const TopBar = () => {
  return (
    <>
      <div className="w-full bg-gray-900 text-white py-2 text-center text-xs md:text-sm font-medium tracking-wide shadow-md relative z-[60]">
        🚚 Free Delivery for all orders over Rs. 5,000! | Use Code: <span className="text-orange-500 font-bold underline">BRANDDEX</span>
      </div>

      <div className="w-full bg-orange-600 py-3 shadow-inner relative z-[55]">
        <div className="max-w-7xl mx-auto px-10 flex justify-between items-center text-white text-[11px] font-bold uppercase tracking-widest">
          <span>Premium Quality</span>
          <span>Islandwide Delivery</span>
          <span>Secure Payments</span>
        </div>
      </div>
    </>
  );
};

export default TopBar;

