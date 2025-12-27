import { motion, AnimatePresence } from "framer-motion";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import toast from 'react-hot-toast';

const AuthModal = ({
  showLogin,
  showSignUp,
  showOtpInput,
  email,
  setEmail,
  password,
  setPassword,
  nameInput,
  setNameInput,
  phoneNumber,
  setPhoneNumber,
  otp,
  setOtp,
  onClose,
  onSwitchToSignUp,
  onSwitchToLogin,
  onOTPVerify,
  onSignInSubmit,
  handleGoogleLogin,
  handleFacebookLogin,
  setUserName,
  setIsLoggedIn,
  showCustomToast
}) => {
  const handleEmailAuth = async () => {
    try {
      if (showSignUp) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        await setDoc(doc(db, "users", user.uid), { fullName: nameInput, email: email, createdAt: new Date() });
        setUserName(nameInput);
        setIsLoggedIn(true);
        showCustomToast("Welcome to Branddex", "Account Created Successfully!", "user");
      } else {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        const userDoc = await getDoc(doc(db, "users", user.uid));
        const finalName = userDoc.exists() ? userDoc.data().fullName : "User";
        setUserName(finalName);
        setIsLoggedIn(true);
        showCustomToast("Welcome Back!", `Logged in as ${finalName.split(' ')[0]}`, "success");
      }
      onClose();
    } catch (error) {
      toast.error(error.message, { style: { borderRadius: '0px', background: '#333', color: '#fff' } });
    }
  };

  return (
    <AnimatePresence>
      {(showLogin || showSignUp) && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-gray-950/70 backdrop-blur-sm"
          />

          <motion.div 
            initial={{ scale: 0.8, opacity: 0, y: 100 }}
            animate={{ 
              scale: 1, 
              opacity: 1, 
              y: 0,
              transition: { type: "spring", damping: 25, stiffness: 300 } 
            }}
            exit={{ scale: 0.8, opacity: 0, y: 100 }}
            className="bg-white w-full max-w-xl rounded-[40px] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.5)] relative z-10 overflow-hidden border border-gray-100"
          >
            <div className="flex flex-col md:flex-row h-full">
              <div className="hidden md:flex w-2/5 bg-gray-900 p-10 flex-col justify-between relative overflow-hidden">
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/20">
                    <span className="text-2xl font-black text-white">B</span>
                  </div>
                  <h3 className="text-white text-2xl font-black leading-tight uppercase tracking-tighter">
                    Unlock <br /> Premium <br /> Access.
                  </h3>
                </div>
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest relative z-10">
                  Official Branddex Partner
                </p>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-600/20 rounded-full blur-3xl" />
              </div>

              <div className="flex-1 p-8 sm:p-10">
                <div className="flex bg-gray-100 p-1 rounded-2xl mb-8 border border-gray-200/50">
                  <button 
                    onClick={onSwitchToLogin}
                    className={`flex-1 py-3 text-[11px] font-black uppercase tracking-wider rounded-xl transition-all ${showLogin ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-400'}`}
                  >
                    Sign In
                  </button>
                  <button 
                    onClick={onSwitchToSignUp}
                    className={`flex-1 py-3 text-[11px] font-black uppercase tracking-wider rounded-xl transition-all ${showSignUp ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-400'}`}
                  >
                    Join Now
                  </button>
                </div>

                <div id="recaptcha-container"></div>

                {showOtpInput ? (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid gap-4">
                    <div className="text-center mb-2">
                      <h4 className="text-lg font-black text-gray-900 uppercase">Verify Phone</h4>
                      <p className="text-xs text-gray-500 font-bold">Code sent to +{phoneNumber}</p>
                    </div>
                    <input 
                      type="text" 
                      maxLength={6}
                      placeholder="· · · · · ·" 
                      className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500/10 focus:bg-white py-4 px-6 rounded-2xl outline-none font-black text-center text-2xl tracking-[0.5em] transition-all"
                      onChange={(e) => setOtp(e.target.value)}
                      value={otp}
                    />
                    <button 
                      onClick={onOTPVerify}
                      className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] hover:bg-orange-600 transition-all active:scale-95"
                    >
                      Confirm Code
                    </button>
                    <button onClick={() => onClose()} className="text-[10px] font-black text-orange-600 uppercase tracking-widest mt-2">Change Number</button>
                  </motion.div>
                ) : (
                  <div className="grid gap-4">
                    {showSignUp && (
                      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <input 
                          type="text" 
                          placeholder="Full Name" 
                          value={nameInput}
                          onChange={(e) => setNameInput(e.target.value)}
                          className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500/10 focus:bg-white py-3.5 px-6 rounded-2xl outline-none font-bold text-gray-800 transition-all placeholder:text-gray-300" 
                        />
                      </motion.div>
                    )}

                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500/10 focus:bg-white py-3.5 px-6 rounded-2xl outline-none font-bold text-gray-800 transition-all placeholder:text-gray-300" 
                    />

                    <input 
                      type="password" 
                      placeholder="Password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500/10 focus:bg-white py-3.5 px-6 rounded-2xl outline-none font-bold text-gray-800 transition-all placeholder:text-gray-300" 
                    />

                    <button 
                      onClick={handleEmailAuth}
                      className="w-full bg-orange-600 text-white py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] shadow-lg shadow-orange-200 hover:bg-gray-900 transition-all active:scale-95 mt-2"
                    >
                      {showLogin ? "Authenticate" : "Create Account"}
                    </button>
                  </div>
                )}

                {!showOtpInput && (
                  <>
                    <div className="flex items-center gap-3 mt-8">
                      <div className="h-[1px] flex-1 bg-gray-100"></div>
                      <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest">Or Access via</span>
                      <div className="h-[1px] flex-1 bg-gray-100"></div>
                    </div>
                    
                    <div className="flex flex-col gap-3 mt-4">
                      <div className="flex gap-3">
                        <button onClick={handleGoogleLogin} className="flex-1 flex items-center justify-center py-3 border-2 border-gray-50 rounded-2xl hover:bg-gray-50 transition-all active:scale-95">
                          <img src="https://www.svgrepo.com/show/355037/google.svg" className="h-4 w-4" alt="Google" />
                        </button>
                        <button onClick={handleFacebookLogin} className="flex-1 flex items-center justify-center py-3 border-2 border-gray-50 rounded-2xl hover:bg-gray-50 transition-all active:scale-95">
                          <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" className="h-4 w-4" alt="Facebook" />
                        </button>
                      </div>
                      
                      <div className="relative group">
                        <input 
                          type="text"
                          placeholder="077 123 4567"
                          value={phoneNumber}
                          className="w-full bg-gray-900 text-white text-[11px] font-bold py-3.5 px-6 rounded-2xl outline-none placeholder:text-gray-500"
                          onChange={(e) => setPhoneNumber(e.target.value)}
                        />
                        <button 
                          onClick={onSignInSubmit}
                          className="absolute right-2 top-2 bottom-2 bg-orange-600 text-white px-4 rounded-xl text-[10px] font-black uppercase hover:bg-white hover:text-orange-600 transition-all active:scale-95"
                        >
                          Send Code
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-900 transition-colors z-20"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;

