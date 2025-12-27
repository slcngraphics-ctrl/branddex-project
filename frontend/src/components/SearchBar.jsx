import { useMemo } from 'react';

const SearchBar = ({
  searchTerm,
  setSearchTerm,
  showSuggestions,
  setShowSuggestions,
  suggestedProducts,
  onProductSelect
}) => {
  return (
    <div className="max-w-xl mx-auto -mt-8 relative z-40 px-4">
      <div className="relative group">
        <div className="mt-[70px]">
          <div className="relative">
            <input 
              type="text" 
              value={searchTerm} 
              onChange={(e) => {
                setSearchTerm(e.target.value); 
                setShowSuggestions(true);      
              }} 
              onFocus={() => setShowSuggestions(true)} 
              placeholder="Search for your favorite products..." 
              className="w-full bg-white border border-gray-200 py-4 pl-12 pr-28 rounded-2xl text-gray-900 focus:ring-4 focus:ring-orange-500/10 transition-all outline-none shadow-xl font-medium" 
            />
            
            <div className="absolute inset-y-0 left-4 flex items-center text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <div className="absolute inset-y-1.5 right-1.5 flex items-center gap-2">
              {searchTerm && (
                <button 
                  onClick={() => {setSearchTerm(""); setShowSuggestions(false);}}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </button>
              )}

              <button 
                onClick={() => {
                  if(searchTerm.trim()) {
                    setShowSuggestions(false);
                    const match = suggestedProducts.find(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
                    if (match) {
                      onProductSelect(match);
                    }
                  }
                }}
                className={`font-bold py-2 px-6 rounded-xl text-sm transition-all shadow-md text-white ${
                  searchTerm.trim() 
                    ? "bg-orange-600 active:scale-95 hover:bg-orange-700 cursor-pointer" 
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                Search
              </button>
            </div>
            
            {showSuggestions && suggestedProducts.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white mt-3 rounded-2xl shadow-2xl border border-gray-100 z-[300] overflow-hidden py-2 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 py-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">Suggested Products</div>
                {suggestedProducts.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setSearchTerm(item.name);       
                      setShowSuggestions(false);      
                      onProductSelect(item);
                    }}
                    className="px-4 py-3 hover:bg-orange-50 cursor-pointer flex items-center gap-4 transition-colors group"
                  >
                    <img src={item.image} alt="" className="w-10 h-10 object-cover rounded-lg shadow-sm" />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-800 group-hover:text-orange-600 transition-colors">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.price}</p>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-300 group-hover:text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;

