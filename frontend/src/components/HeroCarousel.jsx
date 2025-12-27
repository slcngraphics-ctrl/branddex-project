import { motion, AnimatePresence } from "framer-motion";

const HeroCarousel = ({ slides, currentSlide }) => {
  return (
    <div className="relative h-[300px] md:h-[400px] overflow-hidden border-b border-gray-100">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.8 }}
          className={`absolute inset-0 flex items-center justify-center ${slides[currentSlide].bg}`}
        >
          <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl mx-auto px-10">
            <div className={`text-left md:w-1/2 ${slides[currentSlide].type === "hero" ? 'text-gray-900' : 'text-white'}`}>
              <h2 className="text-3xl md:text-5xl font-black uppercase mb-3 leading-tight">
                {slides[currentSlide].type === "hero" ? (
                  <>The Future of <span className="text-orange-600">Shopping</span></>
                ) : slides[currentSlide].title}
              </h2>
              <p className="text-sm md:text-lg opacity-90 mb-6 font-medium">{slides[currentSlide].desc}</p>
              <button className={`px-8 py-2.5 rounded-xl font-black uppercase transition-all ${slides[currentSlide].type === "hero" ? 'bg-orange-600 text-white' : 'bg-white text-gray-900 hover:bg-orange-500 hover:text-white'}`}>
                Shop Now
              </button>
            </div>
            <div className="hidden md:block md:w-1/2 h-[250px] md:h-[320px]">
              <img src={slides[currentSlide].img} className="w-full h-full object-cover rounded-3xl shadow-xl border-4 border-white/10" alt="promo" />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {slides.map((_, i) => (
          <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${currentSlide === i ? "w-8 bg-orange-600" : "w-2 bg-gray-300"}`} />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;

