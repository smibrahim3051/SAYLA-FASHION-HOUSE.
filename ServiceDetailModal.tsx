import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingCart, CreditCard, Star } from 'lucide-react';

interface ServiceProduct {
  id: number;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  price: string;
  oldPrice: string;
  discount: string;
  rating: number;
}

interface ServiceDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: ServiceProduct | null;
  onOrderClick: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ isOpen, onClose, product, onOrderClick }) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-0 bg-black/90 backdrop-blur-sm">
          {/* Overlay click to close */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, scale: 1, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1, y: 50 }}
            className="bg-[#FDFCF9] w-full h-full rounded-none overflow-hidden shadow-2xl relative flex flex-col md:flex-row z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-50 p-3 bg-white/20 backdrop-blur-md hover:bg-white/40 text-white md:text-brand-dark rounded-full transition-all duration-300 shadow-xl"
            >
              <X size={20} />
            </button>

            {/* Image Section */}
            <div className="w-full md:w-1/2 h-[45vh] md:h-auto relative overflow-hidden bg-neutral-100">
               <img 
                 src={product.image} 
                 alt={product.title}
                 className="w-full h-full object-cover"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute top-6 left-6 z-10 bg-[#F27D26] text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                 {product.discount}
               </div>
            </div>

            {/* Content Section */}
            <div className="w-full md:w-1/2 p-8 md:p-14 flex flex-col justify-center bg-[#FDFCF9] overflow-y-auto">
              <div className="space-y-8">
                <div className="space-y-3">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 block">
                    {product.category}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-brand-dark leading-none">
                    {product.title}
                  </h2>
                  <div className="flex items-center gap-1 text-[#F27D26] pt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                    ))}
                    <span className="text-[10px] font-bold text-neutral-400 ml-2">({product.rating}/5.0)</span>
                  </div>
                </div>

                <div className="py-6 border-y border-black/5 flex items-baseline gap-4">
                  <span className="text-4xl font-black text-brand-dark">৳{product.price}</span>
                  <span className="text-xl text-neutral-300 line-through font-medium italic">৳{product.oldPrice}</span>
                </div>

                <div className="space-y-4">
                   <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-dark">The Vision</h4>
                   <p className="text-neutral-500 leading-relaxed text-sm md:text-base">
                     {product.longDescription}
                   </p>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row gap-4">
                  <button
                    className="flex-1 bg-brand-dark text-white px-8 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#F27D26] transition-all duration-300 flex items-center justify-center gap-3 shadow-lg transform active:scale-95"
                  >
                    <ShoppingCart size={18} />
                    Add to Cart
                  </button>
                  <button
                    onClick={() => {
                      onOrderClick();
                    }}
                    className="flex-1 px-8 py-5 border-2 border-brand-dark rounded-2xl text-[10px] font-black uppercase tracking-widest text-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-300 flex items-center justify-center gap-3 transform active:scale-95"
                  >
                    <CreditCard size={18} />
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
