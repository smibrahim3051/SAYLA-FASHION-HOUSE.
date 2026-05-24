import { motion } from 'motion/react';
import { ArrowRight, Instagram, Twitter, Linkedin, Github } from 'lucide-react';
import React, { useRef } from 'react';

export default function Footer({ 
  onOrderClick,
  logo,
  onLogoUpload,
  onAdminOpen
}: { 
  onOrderClick: () => void;
  logo?: string;
  onLogoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAdminOpen?: () => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const tapCount = useRef(0);

  const handleFooterClick = () => {
    tapCount.current++;
    if (tapCount.current >= 5) {
      onAdminOpen?.();
      tapCount.current = 0;
    }
  };

  return (
    <footer id="contact" className="bg-brand-light pt-32 pb-12 px-6 md:px-12 border-t border-black/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32 items-center">
          <div className="lg:col-span-2 flex items-center">
            <button 
              onClick={onOrderClick}
              className="group flex items-center gap-4 text-3xl md:text-5xl font-bold hover:text-brand-accent transition-colors underline underline-offset-[12px] text-brand-dark uppercase tracking-tighter"
            >
              Order Now <ArrowRight size={40} className="group-hover:translate-x-4 transition-transform" />
            </button>
          </div>

          <div className="lg:col-span-2">
            <div className="p-8 md:p-12 bg-black/[0.03] border border-black/5 rounded-2xl flex flex-col md:flex-row justify-between gap-12">
              <div className="space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-dark/40">Location</h3>
                <p className="text-sm font-light uppercase tracking-widest leading-relaxed text-brand-dark/80">
                  Hazrabari Pourashava <br />
                  Melandaha, Jamalpur
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-dark/40">Contact</h3>
                <div className="space-y-2">
                  <p className="text-md font-medium hover:text-brand-accent cursor-pointer transition-colors text-brand-dark truncate max-w-[200px]">Saylajahankakuli@gmail.com</p>
                  <p className="text-md font-medium text-brand-dark">01951913705</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-neutral-100 gap-8">
          <div className="flex items-center gap-6">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-12 h-12 bg-black/[0.03] border border-black/5 rounded-xl flex items-center justify-center overflow-hidden cursor-pointer group"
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
                <span className="text-[10px] font-black tracking-tighter text-brand-dark/40 group-hover:text-brand-accent transition-colors">SFH</span>
              )}
            </div>
            <div 
              onClick={handleFooterClick}
              className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-dark/30 cursor-default select-none"
            >
              © 2026 SAYLA FASHION HOUSE. <br />
              Redefining Style with Timeless Elegance.
            </div>
          </div>

          <div className="flex gap-8">
            {[Instagram, Twitter, Linkedin, Github].map((Icon, i) => (
              <motion.a 
                key={i}
                href="#"
                whileHover={{ y: -5, color: '#F27D26' }}
                className="text-brand-dark/40 transition-colors"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
          
          <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-dark/30 italic">
            Focus on the future
          </div>
        </div>
      </div>
    </footer>
  );
}
