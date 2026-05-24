import { motion } from 'motion/react';

const words = [
  "SAYLA FASHION HOUSE", "SAYLA FASHION HOUSE", "SAYLA FASHION HOUSE", "SAYLA FASHION HOUSE"
];

export default function Marquee() {
  return (
    <div className="py-20 bg-brand-dark/[0.03] border-y border-black/5 overflow-hidden whitespace-nowrap">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="inline-block"
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="inline-block">
            {words.map((word, j) => (
              <span key={j} className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mx-8 opacity-20 hover:opacity-100 transition-opacity cursor-default text-brand-dark">
                {word} <span className="text-brand-accent ml-8">•</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
