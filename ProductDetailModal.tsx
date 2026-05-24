import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  realImage: string;
  color: string;
  originalPrice: string;
  discountPrice: string;
}

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Project | null;
  onOrderClick: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ isOpen, onClose, product, onOrderClick }) => {
  if (!product) return null;

  const discountPercentage = Math.round(
    ((Number(product.originalPrice) - Number(product.discountPrice)) / Number(product.originalPrice)) * 100
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 1, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1, y: 50 }}
            className="bg-white w-full h-full overflow-hidden shadow-2xl relative flex flex-col md:flex-row"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-50 p-3 bg-white/20 backdrop-blur-lg hover:bg-brand-accent text-white rounded-full transition-all duration-300 shadow-xl"
            >
              <X size={24} />
            </button>

            {/* Image Section */}
            <div className="w-full md:w-1/2 h-[40vh] md:h-auto relative bg-black/5 overflow-hidden">
               <img 
                 src={product.image} 
                 alt={product.title}
                 className="w-full h-full object-cover object-center"
                 referrerPolicy="no-referrer"
               />
               
               {discountPercentage > 0 && (
                 <div className="absolute top-6 left-6 z-10 bg-brand-accent text-white px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                   {discountPercentage}% OFF
                 </div>
               )}
            </div>

            {/* Details Section */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white overflow-y-auto">
              <div className="space-y-8">
                <div className="space-y-4">
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-dark/40 block">
                    {product.category}
                  </span>
                  <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter text-brand-dark leading-tight">
                    {product.title}
                  </h2>
                </div>

                <div className="flex items-center gap-6 py-6 border-y border-black/5">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-brand-dark/40 uppercase tracking-widest mb-1">Price</span>
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl font-black text-brand-dark">৳{product.discountPrice}</span>
                      {Number(product.originalPrice) > Number(product.discountPrice) && (
                        <span className="text-lg text-neutral-300 line-through font-medium italic">৳{product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                  
                  {discountPercentage > 0 && (
                    <div className="px-4 py-2 bg-emerald-50 rounded-lg text-emerald-600">
                      <span className="text-[10px] font-black uppercase tracking-wider block">Special Offer</span>
                      <span className="text-xs font-bold">Save ৳{Number(product.originalPrice) - Number(product.discountPrice)}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                   <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-dark">Description</h4>
                   <p className="text-neutral-500 leading-relaxed text-sm md:text-base">
                     Unleash elegance with the {product.title}. Part of our exclusive {product.category}, this masterpiece is designed for those who value timeless style and premium craftsmanship. Made from the finest materials, it offers unmatched comfort and a fit that speaks sophistication.
                   </p>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => {
                      onOrderClick();
                      onClose();
                    }}
                    className="flex-1 bg-brand-dark text-white px-8 py-5 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-accent transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-brand-accent/20 transform active:scale-95"
                  >
                    <ShoppingBag size={18} />
                    Order Now
                  </button>
                  <button
                    onClick={onClose}
                    className="px-8 py-5 border border-black/10 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] text-brand-dark hover:bg-black/5 transition-all duration-300 flex items-center justify-center gap-3"
                  >
                    Continue Browsing
                    <ArrowRight size={18} />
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
