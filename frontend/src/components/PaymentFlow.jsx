const PaymentFlow = ({
  paymentStep,
  isDirectBuy,
  selectedProduct,
  cartItems,
  otp,
  setOtp,
  onPaymentComplete,
  onContinueShopping
}) => {
  const calculateTotal = () => {
    if (isDirectBuy && selectedProduct) {
      return typeof selectedProduct.price === 'string' 
        ? parseInt(selectedProduct.price.replace(/\D/g, ''), 10) 
        : selectedProduct.price;
    }
    return cartItems.reduce((sum, item) => {
      return sum + (typeof item.price === 'string' ? parseInt(item.price.replace(/\D/g, ''), 10) : item.price);
    }, 0);
  };

  const total = calculateTotal();

  if (paymentStep === 'redirecting') {
    return (
      <div className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 border-4 border-slate-100 border-t-orange-600 rounded-full animate-spin mb-4"></div>
        <h2 className="text-xl font-bold text-slate-800 tracking-tighter">Connecting to Secure Gateway...</h2>
        <p className="text-gray-500 text-sm px-10">Please wait while we redirect you to the bank's secure payment page.</p>
      </div>
    );
  }

  if (paymentStep === 'card') {
    return (
      <div className="fixed inset-0 bg-gray-100 z-[9998] flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-300">
          <div className="bg-orange-600 p-6 text-white text-center">
            <h2 className="text-xl font-black uppercase tracking-tighter">Secure Checkout</h2>
          </div>
          <div className="p-8 space-y-5">
            <div className="bg-gray-50 p-4 rounded-xl flex justify-between items-center">
              <span className="text-gray-400 font-bold uppercase text-[10px]">Total Amount:</span>
              <span className="text-lg font-black text-slate-800">
                LKR {total.toLocaleString()}.00
              </span>
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase">Card Number</label>
              <input type="text" placeholder="xxxx xxxx xxxx 4111" className="w-full border-b-2 p-2 outline-none focus:border-orange-500 font-mono text-lg" />
            </div>
            <div className="flex gap-4">
              <input type="text" placeholder="MM / YY" className="flex-1 border-b-2 p-2 outline-none font-mono" />
              <input type="password" placeholder="CVC" className="flex-1 border-b-2 p-2 outline-none font-mono" />
            </div>
            <button 
              onClick={() => onPaymentComplete('bank')}
              className="w-full bg-orange-600 text-white py-4 rounded-xl font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all"
            >
              Pay Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (paymentStep === 'bank') {
    return (
      <div className="fixed inset-0 bg-slate-100 z-[9999] flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-sm border-t-[6px] border-blue-800 shadow-2xl p-8 rounded-sm">
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h1 className="text-blue-900 font-black text-2xl uppercase">HNB BANK</h1>
            <div className="flex gap-1">
              <img src="https://upload.wikimedia.org/wikipedia/commons/d/d6/Visa_2021.svg" className="h-3" alt="visa" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-5" alt="mastercard" />
            </div>
          </div>
          <p className="text-xs text-gray-600 mb-6 leading-relaxed">
            Please enter the **6-digit One-Time Password (OTP)** sent to your registered mobile number to authorize this transaction.
          </p>
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded text-[11px] text-blue-800 border border-blue-100 font-mono">
              Merchant: **BRANDDEX ONLINE SHOP** <br/>
              Amount: **LKR {total.toLocaleString()}.00**
            </div>
            <input 
              type="text" 
              maxLength="6"
              placeholder="0 0 0 0 0 0"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border-2 border-gray-200 p-4 text-center text-3xl font-bold tracking-[8px] focus:border-blue-800 outline-none rounded-lg"
            />
            <button 
              onClick={() => {
                if(otp.length === 6) {
                  onPaymentComplete('success');
                } else {
                  alert("Invalid OTP! Please enter the 6-digit code.");
                }
              }}
              className="w-full bg-blue-800 text-white py-4 font-bold text-sm uppercase tracking-widest hover:bg-blue-900 transition-all"
            >
              Submit & Verify
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (paymentStep === 'success') {
    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[10000] flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-sm rounded-[2rem] p-10 text-center animate-in zoom-in slide-in-from-bottom-10 duration-500 shadow-2xl">
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-gray-800 mb-3 tracking-tight">Payment Success!</h2>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed">
            Your payment was processed successfully. <br/>
            {!isDirectBuy && <b>Your cart has been cleared.</b>}
          </p>
          <button 
            onClick={onContinueShopping}
            className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold uppercase tracking-[3px] shadow-xl active:scale-95 transition-all"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default PaymentFlow;

