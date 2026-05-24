import { motion } from 'motion/react';
import React, { useState, useEffect, useRef } from 'react';
import { Camera, Link as LinkIcon } from 'lucide-react';

const DEFAULT_ABOUT_IMAGE = "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200";

export default function About() {
  const [image, setImage] = useState(DEFAULT_ABOUT_IMAGE);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('sayla-about-image');
    if (saved) setImage(saved);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImage(result);
        localStorage.setItem('sayla-about-image', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlChange = () => {
    const url = prompt("স্টুডিও ইমেজের লিঙ্ক (URL) দিন:", image);
    if (url && url !== image) {
      setImage(url);
      localStorage.setItem('sayla-about-image', url);
    }
  };

  return (
    <section id="about" className="py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="lg:w-1/2"
        >
          <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-12 text-brand-dark">
            SAYLA <span className="italic font-serif text-brand-accent">FASHION</span> HOUSE
          </h2>
          <div className="space-y-8 text-neutral-600 text-lg md:text-xl font-light leading-relaxed">
            <p>
              Founded on the principles of quality craftsmanship and modern aesthetics, Sayla Fashion House brings you a curated collection of premium apparel. We believe that fashion is a way to express who you are without speaking.
            </p>
            <p>
              From traditional roots to contemporary trends, we ensure every stitch reflects perfection and every fabric tells a story of elegance.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-2 gap-12 border-t border-white/5 pt-12">
            <div>
              <h4 className="text-3xl font-bold text-white mb-2 text-brand-dark">12+</h4>
              <p className="text-xs uppercase tracking-widest text-neutral-500 font-bold">Awards Won</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-white mb-2 text-brand-dark">50+</h4>
              <p className="text-xs uppercase tracking-widest text-neutral-500 font-bold">Happy Clients</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="lg:w-1/2 relative group"
        >
          <div className="aspect-square rounded-2xl overflow-hidden bg-neutral-50 border border-neutral-100 relative">
            <img 
              src={image} 
              alt="Studio Life" 
              className="w-full h-full object-cover opacity-80 transition-all duration-700"
            />
            
            <div className="absolute top-4 right-4 flex gap-2 z-40">
              <button 
                type="button"
                onClick={handleUrlChange}
                className="p-3 bg-white/90 backdrop-blur rounded-full shadow-lg text-brand-dark hover:bg-brand-accent hover:text-white transition-all transform active:scale-95 md:opacity-0 md:group-hover:opacity-100"
              >
                <LinkIcon size={18} />
              </button>
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-3 bg-white/90 backdrop-blur rounded-full shadow-lg text-brand-dark hover:bg-brand-accent hover:text-white transition-all transform active:scale-95 md:opacity-0 md:group-hover:opacity-100"
              >
                <Camera size={18} />
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
          </div>
          {/* Accent decoration */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-accent/10 blur-3xl -z-10 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
