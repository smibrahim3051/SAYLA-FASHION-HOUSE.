import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import React, { useState, useRef } from 'react';

export default function Navbar({ 
  onOrderClick, 
  logo, 
  onLogoUpload 
}: { 
  onOrderClick: () => void;
  logo?: string;
  onLogoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 md:py-10 flex justify-between items-center bg-brand-light/80 backdrop-blur-sm border-b border-black/5">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="flex items-center gap-3 group"
        >
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="w-10 h-10 bg-brand-dark/5 rounded-lg flex items-center justify-center overflow-hidden border border-black/5 group-hover:border-brand-accent transition-colors cursor-pointer relative"
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={onLogoUpload} 
            />
            {logo ? (
              <img 
                src={logo} 
                alt="Logo" 
                className="w-full h-full object-cover" 
              />
            ) : (
              <span className="text-[10px] font-black tracking-tighter text-brand-dark group-hover:text-brand-accent transition-colors">SFH</span>
            )}
          </div>
          <a href="#home" className="text-xl font-bold tracking-tighter text-brand-dark">
            SAYLA FASHION HOUSE<span className="text-brand-accent">.</span>
          </a>
        </motion.div>

      <div className="hidden md:flex gap-12 text-xs font-semibold tracking-widest uppercase items-center text-brand-dark">
        {['Home', 'Works', 'About', 'Contact'].map((item, i) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 * i, ease: "circOut" }}
            className="hover:text-brand-accent transition-colors"
          >
            {item}
          </motion.a>
        ))}
        <motion.button
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "circOut" }}
          onClick={onOrderClick}
          className="px-6 py-2 bg-brand-dark text-white rounded-full hover:bg-brand-accent transition-all active:scale-95"
        >
          Order Now
        </motion.button>
      </div>

      <motion.button 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "circOut" }}
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-brand-dark relative z-[60]"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </motion.button>
      
      {/* Mobile Menu Backdrop */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 bg-white flex flex-col items-center justify-center gap-8 md:hidden z-50 overflow-y-auto py-10"
        >
          {['Home', 'Works', 'About', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-4xl font-bold tracking-tighter hover:text-brand-accent transition-colors text-brand-dark"
            >
              {item}
            </a>
          ))}
          <button
            onClick={() => {
              onOrderClick();
              setIsOpen(false);
            }}
            className="mt-8 px-12 py-4 bg-brand-dark text-white rounded-full text-lg font-bold uppercase tracking-widest hover:bg-brand-accent transition-all active:scale-95"
          >
            Order Now
          </button>
        </motion.div>
      )}
    </nav>
  );
}
