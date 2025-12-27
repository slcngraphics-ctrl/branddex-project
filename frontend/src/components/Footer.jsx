import brandLogo from '../assets/Copilot_20251226_120529.png';

const Footer = () => {
  return (
    <>
      <footer className="bg-[#2e2e2e] text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <h4 className="text-orange-500 font-bold mb-6 uppercase tracking-wider text-sm">Customer Care</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="hover:text-white transition-colors cursor-pointer">Help Center</li>
                <li className="hover:text-white transition-colors cursor-pointer">How to Buy</li>
                <li className="hover:text-white transition-colors cursor-pointer">Returns & Refunds</li>
                <li className="hover:text-white transition-colors cursor-pointer">Contact Us</li>
                <li className="hover:text-white transition-colors cursor-pointer">Terms & Conditions</li>
              </ul>
            </div>

            <div>
              <h4 className="text-orange-500 font-bold mb-6 uppercase tracking-wider text-sm">Branddex</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="hover:text-white transition-colors cursor-pointer">About Branddex</li>
                <li className="hover:text-white transition-colors cursor-pointer">Digital Payments</li>
                <li className="hover:text-white transition-colors cursor-pointer">Branddex Blog</li>
                <li className="hover:text-white transition-colors cursor-pointer">Branddex Mart</li>
                <li className="hover:text-white transition-colors cursor-pointer">Exclusive Deals</li>
              </ul>
            </div>

            <div>
              <h4 className="text-orange-500 font-bold mb-6 uppercase tracking-wider text-sm">Follow Us</h4>
              <div className="flex gap-4 mb-8">
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-600 cursor-pointer transition-all">f</div>
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-600 cursor-pointer transition-all">ig</div>
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-600 cursor-pointer transition-all">yt</div>
              </div>
              <h4 className="text-gray-200 font-bold mb-4 text-xs uppercase italic">Download Our App</h4>
              <div className="flex flex-col gap-2">
                <div className="bg-black border border-gray-700 p-2 rounded-lg flex items-center gap-3 cursor-pointer hover:border-orange-500 transition-all">
                  <div className="text-[10px] leading-tight text-gray-400 font-medium">Get it on <br/><span className="text-white text-sm font-bold tracking-tight">Google Play</span></div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-orange-500 font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                No. 123, Brand Road,<br />
                Colombo 07, Sri Lanka.
              </p>
              <p className="text-white font-black text-lg italic tracking-tighter">support@branddex.lk</p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Payment Methods</span>
              <div className="flex gap-2 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer">
                <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold">VISA</div>
                <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold">MASTER</div>
                <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold">AMEX</div>
              </div>
            </div>

            <div className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">
              © {new Date().getFullYear()} BRANDDEX SRI LANKA. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>
      </footer>

      <footer className="bg-white border-t border-gray-200 pt-16 pb-8 text-gray-600 font-sans mt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <img src={brandLogo} alt="Logo" className="h-10 w-auto" />
            <span className="text-2xl font-bold text-orange-600">Branddex</span>
          </div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">© 2025 Branddex Global Ltd. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;

