import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkGrid from './components/WorkGrid';
import About from './components/About';
import Services from './components/Services';
import Footer from './components/Footer';
import Marquee from './components/Marquee';
import { motion, useScroll, useSpring } from 'motion/react';
import { OrderModal } from './components/OrderModal';
import { AdminLoginModal } from './components/AdminLoginModal';

export default function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [logo, setLogo] = useState<string | undefined>(() => {
    return localStorage.getItem('sayla_logo') || undefined;
  });

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setLogo(base64);
        localStorage.setItem('sayla_logo', base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-brand-light min-h-screen text-brand-dark selection:bg-brand-accent selection:text-white">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-brand-accent origin-left z-[60]"
        style={{ scaleX }}
      />
      
      <Navbar 
        onOrderClick={() => setIsOrderModalOpen(true)} 
        logo={logo} 
        onLogoUpload={handleLogoUpload}
      />
      
      <main>
        <div id="home">
          <Hero onOrderClick={() => setIsOrderModalOpen(true)} />
        </div>
        <Marquee />
        <div id="works">
          <WorkGrid onOrderClick={() => setIsOrderModalOpen(true)} isAdmin={isAdmin} />
        </div>
        <About />
        <Services onOrderClick={() => setIsOrderModalOpen(true)} />
      </main>
      
      <Footer 
        onOrderClick={() => setIsOrderModalOpen(true)} 
        logo={logo} 
        onLogoUpload={handleLogoUpload}
        onAdminOpen={() => setIsAdminLoginOpen(true)}
      />
      
      <OrderModal 
        isOpen={isOrderModalOpen} 
        onClose={() => setIsOrderModalOpen(false)} 
      />

      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLogin={(password) => {
          if (password === 'admin123') {
            setIsAdmin(true);
            setIsAdminLoginOpen(false);
            alert('Admin Access Granted');
          } else {
            alert('Incorrect Password');
          }
        }}
      />
      
      {/* Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-multiply">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence 
              type="fractalNoise" 
              baseFrequency="0.65" 
              numOctaves="3" 
              stitchTiles="stitch" 
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>
    </div>
  );
}
