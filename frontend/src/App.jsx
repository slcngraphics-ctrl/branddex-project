import SupportPage from "./components/sup"; 
import DashboardPage from "./pages/DashboardPage";
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { signOut } from "firebase/auth";
import { 
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup 
} from "firebase/auth";
import toast, { Toaster } from 'react-hot-toast';
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

// Component Imports
import LoadingScreen from './components/LoadingScreen';
import TopBar from './components/TopBar';
import NavBar from './components/NavBar';
import HeroCarousel from './components/HeroCarousel';
import SearchBar from './components/SearchBar';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import AuthModal from './components/AuthModal';
import PaymentFlow from './components/PaymentFlow';
import LogoutConfirmModal from './components/LogoutConfirmModal';
import Footer from './components/Footer';
import { showCustomToast } from './components/CustomToast';

const App = () => {
  // State Management
  const [supportLoading, setSupportLoading] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [showFullDashboard, setShowFullDashboard] = useState(false);
  const [userEmail, setUserEmail] = useState("user@example.com");
  const [userPhoto, setUserPhoto] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("isLoggedIn") === "true");
  const [userName, setUserName] = useState(localStorage.getItem("userName") || "Guest");
  const [nameInput, setNameInput] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [showAllDeals, setShowAllDeals] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [paymentStep, setPaymentStep] = useState('none');
  const [isDirectBuy, setIsDirectBuy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  // Product Data
  const products = [
    { id: 1, name: "Smart Watch Series 9", price: "Rs. 5,400", oldPrice: "Rs. 6,500", discount: "-20%", rating: 4.8, reviews: 124, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Wireless Earbuds Pro", price: "Rs. 3,200", oldPrice: "Rs. 4,000", discount: "-15%", rating: 4.5, reviews: 89, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "Gaming Mouse RGB", price: "Rs. 2,800", oldPrice: "Rs. 3,500", discount: "-10%", rating: 4.7, reviews: 56, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Portable Bluetooth Speaker", price: "Rs. 4,500", oldPrice: "Rs. 5,500", discount: "-18%", rating: 4.6, reviews: 210, image: "https://cdn.thewirecutter.com/wp-content/media/2024/11/portablebluetoothspeakers-2048px-9130.jpg?auto=webp&quality=75&width=1024" },
    { id: 5, name: "Fast Charging Power Bank", price: "Rs. 3,900", oldPrice: "Rs. 4,800", discount: "-25%", rating: 4.9, reviews: 43, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=800" },
    { id: 6, name: "Ultra HD Action Camera", price: "Rs. 12,500", oldPrice: "Rs. 15,000", discount: "-16%", rating: 4.4, reviews: 77, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=800" },
    { id: 7, name: "Mechanical Gaming Keyboard", price: "Rs. 7,800", oldPrice: "Rs. 9,000", discount: "-13%", rating: 4.8, reviews: 152, image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800" },
    { id: 8, name: "Noise Cancelling Headphones", price: "Rs. 8,200", oldPrice: "Rs. 10,500", discount: "-22%", rating: 4.7, reviews: 320, image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=800" },
    { id: 9, name: "Premium Laptop Bag", price: "Rs. 3,500", oldPrice: "Rs. 4,200", discount: "-17%", rating: 4.3, reviews: 28, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800" },
    { id: 10, name: "LED Desk Lamp", price: "Rs. 2,100", oldPrice: "Rs. 2,800", discount: "-25%", rating: 4.5, reviews: 64, image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800" },
  ];

  const hotDeals = [
    { id: 11, name: "Dyson V15 Detect Vacuum", price: "Rs. 85,000", oldPrice: "Rs. 110,000", discount: "-22%", rating: 4.9, reviews: 18, image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=800" },
    { id: 12, name: "Electric Smart Kettle", price: "Rs. 4,200", oldPrice: "Rs. 7,500", discount: "-44%", rating: 4.6, reviews: 52, image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800" },
    { id: 13, name: "Automatic Pet Feeder", price: "Rs. 12,500", oldPrice: "Rs. 18,000", discount: "-30%", rating: 4.8, reviews: 29, image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800" },
    { id: 14, name: "Professional Hair Dryer", price: "Rs. 6,900", oldPrice: "Rs. 10,200", discount: "-32%", rating: 4.7, reviews: 61, image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=800" },
    { id: 15, name: "Portable Projector HD", price: "Rs. 32,000", oldPrice: "Rs. 45,000", discount: "-28%", rating: 4.5, reviews: 37, image: "https://cdn.thewirecutter.com/wp-content/media/2025/09/BEST-PORTABLE-MINI-PROJECTOR-8656-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp" },
    { id: 16, name: "Air Fryer XL 5.5L", price: "Rs. 24,500", oldPrice: "Rs. 35,000", discount: "-30%", rating: 4.9, reviews: 42, image: "https://shop.americastestkitchen.com/media/catalog/product/p/r/prodpage_tray1_philipsairfryer_2x_2.jpg?quality=90&fit=bounds&height=432&width=432" },
    { id: 17, name: "Coffee Espresso Machine", price: "Rs. 45,000", oldPrice: "Rs. 62,000", discount: "-27%", rating: 4.8, reviews: 15, image: "https://images.unsplash.com/photo-1510972527921-ce03766a1cf1?auto=format&fit=crop&q=80&w=800" },
    { id: 18, name: "Smart Security Camera", price: "Rs. 8,900", oldPrice: "Rs. 14,500", discount: "-38%", rating: 4.7, reviews: 88, image: "https://www.telegraph.co.uk/content/dam/recommended/2025/06/12/TELEMMGLPICT000428264676_17497186867980_trans_NvBQzQNjv4BqqVzuuqpFlyLIwiB6NTmJwfSVWeZ_vEN7c6bHu2jJnT8.jpeg?imwidth=640" },
    { id: 19, name: "Digital Kitchen Scale", price: "Rs. 1,800", oldPrice: "Rs. 3,200", discount: "-43%", rating: 4.6, reviews: 110, image: "https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800" },
    { id: 20, name: "Electric Facial Cleanser", price: "Rs. 3,500", oldPrice: "Rs. 5,800", discount: "-40%", rating: 4.5, reviews: 54, image: "https://static-01.daraz.lk/p/9bd459a5986d4e324acda6b5ff33a3f0.jpg" },
  ];

  const slides = [
    { id: "main", type: "hero", title: "The Future of Shopping", desc: "With Branddex, the world's best products are now at your fingertips.", bg: "bg-white", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000" },
    { id: "b1", type: "banner", title: "Flash Sale Now Live", desc: "Get 50% discount on all Electronic items this week.", bg: "bg-orange-600", img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1000" },
    { id: "b2", type: "banner", title: "New Year Collection", desc: "Premium Fashion and Accessories just for you.", bg: "bg-gray-900", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000" },
    { id: "b3", type: "banner", title: "Home & Lifestyle", desc: "Islandwide delivery for all household essentials.", bg: "bg-red-700", img: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=1000" }
  ];

  // Computed values
  const displayedProducts = showAllProducts ? products : products.slice(0, 5);
  const displayedDeals = showAllDeals ? hotDeals : hotDeals.slice(0, 5);

  const suggestedProducts = useMemo(() => {
    const allProducts = [...(products || []), ...(hotDeals || [])];
    if (!searchTerm.trim()) return [];
    return allProducts.filter(item => 
      item.name && item.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 5);
  }, [searchTerm, products, hotDeals]);

  // Handlers
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsLoggedIn(false);
      setUserName("Guest");
      setNameInput("");
      localStorage.clear();
      setShowLogoutConfirm(false);
      
      toast.custom((t) => (
        <motion.div
          initial={{ opacity: 0, y: 50, x: 20 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 20, x: 20 }}
          className={`${
            t.visible ? 'animate-enter' : 'animate-leave'
          } max-w-sm w-full bg-orange-600/60 backdrop-blur-md shadow-2xl rounded-none pointer-events-auto flex border border-white/10`}
        >
          <div className="flex-1 w-0 p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="square" strokeLinejoin="inherit" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-[10px] font-black text-white/90 uppercase tracking-[0.3em]">Session Ended</p>
                <p className="mt-1 text-base font-bold text-white uppercase tracking-tighter">Logged Out Successfully</p>
              </div>
            </div>
          </div>
          <div className="flex border-l border-white/10">
            <button onClick={() => toast.dismiss(t.id)} className="w-full border border-transparent rounded-none p-4 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/5 transition-all">
              <span className="text-lg font-light">✕</span>
            </button>
          </div>
        </motion.div>
      ), { duration: 4000, position: 'bottom-right' });
    } catch (error) {
      console.error("Logout Error:", error);
      toast.error("Logout Failed!");
    }
  };

  const onSignInSubmit = async (e) => {
    if (e) e.preventDefault();
    if (window.recaptchaVerifier) {
      window.recaptchaVerifier.clear();
      window.recaptchaVerifier = null;
    }
    const container = document.getElementById('recaptcha-container');
    if (container) container.innerHTML = '';

    try {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': () => { console.log("reCAPTCHA success"); }
      }, auth);

      let phoneToSubmit = phoneNumber.trim();
      if (phoneToSubmit.startsWith('0')) {
        phoneToSubmit = '+94' + phoneToSubmit.substring(1);
      } else if (!phoneToSubmit.startsWith('+')) {
        phoneToSubmit = '+94' + phoneToSubmit;
      }

      const confirmationResult = await signInWithPhoneNumber(auth, phoneToSubmit, window.recaptchaVerifier);
      window.confirmationResult = confirmationResult;
      setShowOtpInput(true);
      showCustomToast("OTP Sent", `Code sent to ${phoneToSubmit}`, "success");
    } catch (error) {
      console.error("Critical Auth Error:", error);
      if (window.recaptchaVerifier) window.recaptchaVerifier.clear();
      alert("Error: " + error.code);
    }
  };

  const onOTPVerify = async () => {
    try {
      if (!window.confirmationResult) {
        toast.error("Session expired. Please request a new code.");
        return;
      }
      const res = await window.confirmationResult.confirm(otp);
      setIsLoggedIn(true);
      setUserName(res.user.phoneNumber);
      setShowLogin(false);
      setShowSignUp(false);
      setShowOtpInput(false);
      showCustomToast("Success", "Welcome to Branddex!", "success");
    } catch (error) {
      console.error("OTP Error:", error);
      toast.error("Invalid OTP code. Please try again.");
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      await setDoc(doc(db, "users", user.uid), {
        fullName: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
        lastLogin: new Date(),
        authMethod: "google"
      }, { merge: true });
      setUserName(user.displayName);
      setIsLoggedIn(true);
      setShowLogin(false);
      toast.custom((t) => (
        <motion.div
          initial={{ opacity: 0, y: 50, x: 20 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 20, x: 20 }}
          className={`${
            t.visible ? 'animate-enter' : 'animate-leave'
          } max-w-sm w-full bg-orange-600/60 backdrop-blur-md shadow-2xl rounded-none pointer-events-auto flex border border-white/10`}
        >
          <div className="flex-1 w-0 p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="square" strokeLinejoin="inherit" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-[10px] font-black text-white/90 uppercase tracking-[0.3em]">Authentication Success</p>
                <p className="mt-1 text-base font-bold text-white uppercase tracking-tighter">{user.displayName}</p>
              </div>
            </div>
          </div>
          <div className="flex border-l border-white/10">
            <button onClick={() => toast.dismiss(t.id)} className="w-full border border-transparent rounded-none p-4 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/5 transition-all">
              <span className="text-lg font-light">✕</span>
            </button>
          </div>
        </motion.div>
      ), { duration: 5000, position: 'bottom-right' });
    } catch (error) {
      console.error("Google Login Error:", error);
      if (error.code !== 'auth/cancelled-popup-request') {
        toast.error("Login Failed");
      }
    }
  };

  const handleFacebookLogin = () => {
    showCustomToast("Info", "Facebook login is coming soon!", "success");
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSearchTerm("");
    setShowAllProducts(false);
    setShowAllDeals(false);
  };

  const addToCart = (product) => {
    setCartItems(prev => [...prev, product]);
  };

  const removeFromCart = (indexToRemove) => {
    setCartItems(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const toggleWishlist = (product, add) => {
    if (add) {
      setWishlistItems(prev => [...prev, product]);
    } else {
      setWishlistItems(prev => prev.filter(item => item.id !== product.id));
    }
  };

  const handleBuyNow = (product) => {
    setSelectedProduct(product);
    setIsDirectBuy(true);
    setShowCart(false);
    setPaymentStep('redirecting');
    setTimeout(() => setPaymentStep('card'), 2500);
  };

  const handleCheckout = () => {
    setShowCart(false);
    setPaymentStep('redirecting');
    setTimeout(() => setPaymentStep('card'), 2500);
  };

  const handlePaymentComplete = (nextStep) => {
    setPaymentStep(nextStep);
  };

  const handleContinueShopping = () => {
    if (!isDirectBuy) setCartItems([]);
    setPaymentStep('none');
    setOtp('');
    setIsDirectBuy(false);
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  };

  // Effects
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isLoading, slides.length]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setIsLoggedIn(true);
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          setUserName(userData.fullName);
          setUserEmail(userData.email);
          setUserPhoto(userData.photoURL);
        } else {
          setUserName(user.displayName);
          setUserEmail(user.email);
          setUserPhoto(user.photoURL);
        }
      } else {
        setIsLoggedIn(false);
        setUserName("Guest");
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen />
        ) : (
          <motion.div 
            key="content" 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }} 
            className="min-h-screen bg-gray-50 font-sans"
          >
            <TopBar />
            <NavBar
              isLoggedIn={isLoggedIn}
              userName={userName}
              cartItems={cartItems}
              wishlistItems={wishlistItems}
              onLogoClick={handleLogoClick}
              onSupportClick={() => {
                setSupportLoading(true);
                setTimeout(() => {
                  setSupportLoading(false);
                  setShowSupport(true);
                  window.scrollTo(0, 0);
                }, 1500);
              }}
              onWishlistClick={() => setShowWishlist(true)}
              onCartClick={() => setShowCart(true)}
              onLoginClick={() => setShowLogin(true)}
              onSignUpClick={() => {
                setShowSignUp(true);
                setShowLogin(false);
                setShowOtpInput(false);
                setNameInput("");
              }}
              onAccountClick={() => setShowFullDashboard(true)}
              onOrdersClick={() => {
                setShowFullDashboard(true);
              }}
              onLogoutClick={() => setShowLogoutConfirm(true)}
            />

            <HeroCarousel slides={slides} currentSlide={currentSlide} />

            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              showSuggestions={showSuggestions}
              setShowSuggestions={setShowSuggestions}
              suggestedProducts={suggestedProducts}
              onProductSelect={handleProductSelect}
            />

            <main className="max-w-7xl mx-auto px-4 py-16">
              <ProductGrid
                title="Trending Products"
                products={products}
                displayedProducts={displayedProducts}
                showAll={showAllProducts}
                onToggleShowAll={() => setShowAllProducts(!showAllProducts)}
                wishlistItems={wishlistItems}
                onWishlistToggle={toggleWishlist}
                onAddToCart={addToCart}
                onBuyNow={handleBuyNow}
                isLoggedIn={isLoggedIn}
                onLoginClick={() => setShowLogin(true)}
                showCustomToast={showCustomToast}
                variant="trending"
              />

              <ProductGrid
                title="Hot Deals"
                products={hotDeals}
                displayedProducts={displayedDeals}
                showAll={showAllDeals}
                onToggleShowAll={() => setShowAllDeals(!showAllDeals)}
                wishlistItems={wishlistItems}
                onWishlistToggle={toggleWishlist}
                onAddToCart={addToCart}
                onBuyNow={handleBuyNow}
                isLoggedIn={isLoggedIn}
                onLoginClick={() => setShowLogin(true)}
                showCustomToast={showCustomToast}
                variant="hotDeal"
              />
            </main>

            <Footer />

            <CartDrawer
              showCart={showCart}
              cartItems={cartItems}
              isLoggedIn={isLoggedIn}
              onClose={() => setShowCart(false)}
              onRemoveItem={removeFromCart}
              onCheckout={handleCheckout}
              onLoginClick={() => {
                setShowCart(false);
                setShowLogin(true);
              }}
            />

            <ProductModal
              showProductModal={showProductModal}
              selectedProduct={selectedProduct}
              onClose={() => setShowProductModal(false)}
              onBuyNow={handleBuyNow}
              isLoggedIn={isLoggedIn}
              onLoginClick={() => {
                setShowProductModal(false);
                setShowLogin(true);
              }}
            />

            <WishlistDrawer
              showWishlist={showWishlist}
              wishlistItems={wishlistItems}
              onClose={() => setShowWishlist(false)}
              onRemoveItem={(idx) => {
                setWishlistItems(prev => prev.filter((_, i) => i !== idx));
              }}
              onAddToCart={addToCart}
            />

            <AuthModal
              showLogin={showLogin}
              showSignUp={showSignUp}
              showOtpInput={showOtpInput}
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              nameInput={nameInput}
              setNameInput={setNameInput}
              phoneNumber={phoneNumber}
              setPhoneNumber={setPhoneNumber}
              otp={otp}
              setOtp={setOtp}
              onClose={() => {
                setShowLogin(false);
                setShowSignUp(false);
                setShowOtpInput(false);
              }}
              onSwitchToSignUp={() => {
                setShowSignUp(true);
                setShowLogin(false);
                setShowOtpInput(false);
              }}
              onSwitchToLogin={() => {
                setShowLogin(true);
                setShowSignUp(false);
                setShowOtpInput(false);
              }}
              onOTPVerify={onOTPVerify}
              onSignInSubmit={onSignInSubmit}
              handleGoogleLogin={handleGoogleLogin}
              handleFacebookLogin={handleFacebookLogin}
              setUserName={setUserName}
              setIsLoggedIn={setIsLoggedIn}
              showCustomToast={showCustomToast}
            />

            <PaymentFlow
              paymentStep={paymentStep}
              isDirectBuy={isDirectBuy}
              selectedProduct={selectedProduct}
              cartItems={cartItems}
              otp={otp}
              setOtp={setOtp}
              onPaymentComplete={handlePaymentComplete}
              onContinueShopping={handleContinueShopping}
            />

            <LogoutConfirmModal
              showLogoutConfirm={showLogoutConfirm}
              onClose={() => setShowLogoutConfirm(false)}
              onConfirm={handleLogout}
            />

            {supportLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center"
              >
                <div className="w-10 h-10 border-4 border-gray-100 border-t-orange-600 rounded-full animate-spin"></div>
                <p className="mt-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] animate-pulse">Syncing BrandDex Profile...</p>
              </motion.div>
            )}

            {(showDashboard || showFullDashboard) && (
              <DashboardPage 
                userEmail={userEmail} 
                userName={userName} 
                userPhoto={userPhoto}
                onClose={() => {
                  setShowDashboard(false);
                  setShowFullDashboard(false);
                }}
                onOpenSupport={() => {
                  setShowDashboard(false);
                  setShowFullDashboard(false);
                  setShowSupport(true);
                }}
                setIsLoggedIn={setIsLoggedIn}
              />
            )}

            {showSupport && (
              <SupportPage onClose={() => setShowSupport(false)} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default App;
