import brandLogo from '../assets/Copilot_20251226_120529.png';
import UserDropdown from './UserDropdown';

const NavBar = ({
  isLoggedIn,
  userName,
  cartItems,
  wishlistItems,
  onLogoClick,
  onSupportClick,
  onWishlistClick,
  onCartClick,
  onLoginClick,
  onSignUpClick,
  onAccountClick,
  onOrdersClick,
  onLogoutClick
}) => {
  return (
    <nav className="bg-white shadow-sm px-4 md:px-10 py-5 flex justify-between items-center sticky top-0 z-50 border-b border-gray-100">
      <div className="flex items-center w-1/4 shrink-0 cursor-pointer" onClick={onLogoClick}>
        <img src={brandLogo} alt="Branddex Logo" className="h-12 w-auto object-contain" />
        <span className="text-3xl font-bold -ml-1 mt-2 text-orange-600 tracking-tighter"> Brand<span className="text-orange-600">dex</span> </span>
      </div>
      
      <div className="hidden lg:flex items-center justify-center flex-1 gap-10 text-gray-800 font-black text-[15px] uppercase tracking-wider">
        <button className="flex items-center gap-2 hover:text-orange-600 transition-all"> <span className="text-xl">👍</span> Best-Selling Items </button>
        <button className="flex items-center gap-2 hover:text-orange-600 transition-all"> <span className="text-xl">⭐</span> 5-Star Rated </button>
        <button className="hover:text-orange-600 transition-all">New In</button>
        
        <div className="relative group">
          <button className="flex items-center gap-1.5 hover:text-orange-600 transition-all cursor-pointer">
            Categories 
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-100 shadow-2xl rounded-2xl py-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[100]">
            <div className="flex flex-col">
              <a href="#" className="px-6 py-2.5 hover:bg-orange-50 hover:text-orange-600 transition text-sm font-bold border-l-4 border-transparent hover:border-orange-600">Electronics</a>
              <a href="#" className="px-6 py-2.5 hover:bg-orange-50 hover:text-orange-600 transition text-sm font-bold border-l-4 border-transparent hover:border-orange-600">Fashion & Beauty</a>
              <a href="#" className="px-6 py-2.5 hover:bg-orange-50 hover:text-orange-600 transition text-sm font-bold border-l-4 border-transparent hover:border-orange-600">Home & Lifestyle</a>
              <a href="#" className="px-6 py-2.5 hover:bg-orange-50 hover:text-orange-600 transition text-sm font-bold border-l-4 border-transparent hover:border-orange-600">Sports & Outdoor</a>
              <a href="#" className="px-6 py-2.5 hover:bg-orange-50 hover:text-orange-600 transition text-sm font-bold border-l-4 border-transparent hover:border-orange-600">Art Books</a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-end w-1/4 gap-3 md:gap-6 shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onSupportClick}
            className="text-gray-600 hover:text-orange-600 transition p-1 group relative"
          > 
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
              SUPPORT CENTER
            </span>
          </button>

          <button onClick={onWishlistClick} className="text-gray-600 hover:text-orange-600 transition p-1 group relative"> 
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{wishlistItems.length}</span>
            <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
              MY WISHLIST
            </span>
          </button>

          <button onClick={onCartClick} className="text-gray-600 hover:text-orange-600 transition p-1 group relative"> 
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{cartItems.length}</span> 
            <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
              SHOPPING CART
            </span>
          </button>
        </div>
        
        <div className="h-10 w-[1px] bg-gray-200 mx-1 hidden md:block"></div>

        <div className="flex items-center gap-2">
          {isLoggedIn ? (
            <UserDropdown
              userName={userName}
              onAccountClick={onAccountClick}
              onOrdersClick={onOrdersClick}
              onLogoutClick={onLogoutClick}
            />
          ) : (
            <>
              <button 
                onClick={onLoginClick} 
                className="text-gray-700 font-bold text-sm hover:text-orange-600 transition px-4 py-2 uppercase tracking-wide"
              >
                Login
              </button>
              
              <button 
                onClick={onSignUpClick}
                className="bg-orange-600 text-white px-6 py-2.5 rounded-xl font-black text-sm hover:bg-orange-700 transition shadow-lg uppercase tracking-wide"
              >
                Join Now
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;

