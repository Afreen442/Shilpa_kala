import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Home from './screens/Home';
import Gallery from './screens/Gallery';
import Details from './screens/Details';
import Heritage from './screens/Heritage';
import Profile from './screens/Profile';
import Admin from './screens/Admin';
import { Sparkles } from 'lucide-react';

function Splash({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-luxury-black flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative flex flex-col items-center"
      >
        <div className="mb-6 relative">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 border-2 border-luxury-gold/20 border-t-luxury-gold rounded-full"
          />
          <div className="absolute inset-0 flex items-center justify-center text-luxury-gold">
            <Sparkles size={32} />
          </div>
        </div>
        <h1 className="text-4xl font-serif gold-gradient-text tracking-[0.1em] mb-2 uppercase">Shilpa-Kala</h1>
        <p className="text-luxury-gold/50 font-display text-[10px] uppercase tracking-[0.4em]">Ancient Art • Modern Canvas</p>
      </motion.div>
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <div key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/artwork/:id" element={<Details />} />
          <Route path="/heritage" element={<Heritage />} />
          <Route path="/favorites" element={<Profile />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </AnimatePresence>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <Router>
      <AnimatePresence>
        {showSplash && <Splash onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>
      
      {!showSplash && (
        <div className="min-h-screen bg-luxury-black selection:bg-luxury-gold selection:text-luxury-black">
          <Navbar />
          <AnimatedRoutes />
        </div>
      )}
    </Router>
  );
}
