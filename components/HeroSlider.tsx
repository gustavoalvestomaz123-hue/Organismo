
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, ArrowRight } from 'lucide-react';
import { SLIDES } from '../constants';

const HeroSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] scale-110"
            style={{ backgroundImage: `url(${SLIDES[current].image})`, animation: 'zoom-in 20s linear infinite' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-black/20" />

          {/* Content */}
          <div className="relative h-full container mx-auto px-6 flex flex-col justify-center items-start">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="max-w-4xl"
            >
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-semibold tracking-wider uppercase mb-6"
              >
                Exploração Biológica
              </motion.span>
              <h1 className="text-5xl md:text-8xl font-outfit font-extrabold mb-6 leading-tight">
                {SLIDES[current].title.split(' ').map((word, i) => (
                  <span key={i} className="inline-block mr-4">
                    {word}
                  </span>
                ))}
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
                {SLIDES[current].subtitle}
              </p>
              
              <div className="flex flex-wrap gap-4">
                <motion.a
                  href="#features"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-8 py-4 rounded-full bg-gradient-to-r ${SLIDES[current].accent} text-white font-bold flex items-center gap-2 shadow-2xl shadow-rose-500/20 cursor-pointer transition-shadow`}
                >
                  Descubra Mais <ArrowRight className="w-5 h-5" />
                </motion.a>
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                  className="px-8 py-4 rounded-full border border-white/20 backdrop-blur-md text-white font-bold transition-all"
                >
                  Ver Atlas 3D
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-12 right-6 md:right-12 flex items-center gap-4 z-20">
        <button 
          onClick={prevSlide}
          className="p-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-lg hover:bg-white/10 transition-all text-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="p-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-lg hover:bg-white/10 transition-all text-white"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-12 left-6 md:left-12 flex items-center gap-3 z-20">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              current === i ? 'w-12 bg-white' : 'w-4 bg-white/30'
            }`}
          />
        ))}
      </div>
      
      <style>{`
        @keyframes zoom-in {
          from { transform: scale(1); }
          to { transform: scale(1.15); }
        }
      `}</style>
    </div>
  );
};

export default HeroSlider;
