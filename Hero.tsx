import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export default function Hero({ onOrderClick }: { onOrderClick: () => void }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-xs uppercase tracking-[0.3em] font-medium text-brand-accent mb-6 block">
            Redefining Style with Timeless Elegance
          </span>
          
          <h1 className="text-[14vw] md:text-[10vw] font-bold leading-[0.85] tracking-tighter uppercase mb-12">
            SAYLA FASHION <br />
            <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #0A0A0A' }}>HOUSE</span><span className="text-brand-accent">.</span>
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex flex-col md:flex-row justify-between items-end gap-12"
        >
          <div className="flex flex-col gap-8">
            <p className="max-w-md text-lg md:text-xl text-brand-dark/70 font-light leading-relaxed">
              Founded on the principles of quality craftsmanship and modern aesthetics, Sayla Fashion House brings you a curated collection of premium apparel.
            </p>
            <button 
              onClick={onOrderClick}
              className="w-fit px-10 py-4 bg-brand-dark text-white text-xs font-bold uppercase tracking-[0.2em] rounded-full hover:bg-brand-accent transition-all transform active:scale-95 shadow-xl"
            >
              Order Now
            </button>
          </div>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:flex items-center gap-4 text-xs font-semibold tracking-widest uppercase cursor-pointer"
          >
            Scroll to discover <ArrowDown size={16} className="text-brand-accent" />
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 pointer-events-none opacity-20">
        <div className="absolute top-[20%] right-[15%] w-[40vw] h-[40vw] bg-brand-accent/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[5%] w-[30vw] h-[30vw] bg-neutral-200/50 rounded-full blur-[100px]" />
      </div>
    </section>
  );
}
