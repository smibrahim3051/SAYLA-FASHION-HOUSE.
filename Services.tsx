import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Layout, Smartphone, Globe, PenTool, Camera, Link as LinkIcon, Eye } from 'lucide-react';
import { ServiceDetailModal } from './ServiceDetailModal';

const INITIAL_SERVICES = [
  {
    id: 1,
    icon: Layout,
    title: "Embroidered Organza",
    category: "Luxury Three Piece",
    description: "Exquisite hand-worked embroidery on premium organza fabric with silk dupatta.",
    longDescription: "Step into elegance with our Embroidered Organza collection. Featuring intricate floral handwork, this ensemble includes a luxurious silk inner and a butterfly-style organza dupatta. Perfect for evening galas and wedding festivities.",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&q=80&w=800",
    price: "5500",
    oldPrice: "6800",
    discount: "19% OFF",
    rating: 5.0
  },
  {
    id: 2,
    icon: Smartphone,
    title: "Block Print Cotton",
    category: "Comfort Chic",
    description: "Breathable 100% organic cotton features traditional hand-block printing.",
    longDescription: "Experience the ultimate comfort with our Block Print Cotton series. Sourced from the finest weaving mills, these sets offer a mix of traditional patterns and modern silhouettes, making them ideal for office wear and casual outings.",
    image: "https://images.unsplash.com/photo-1610030469668-3f5f3e4c4bd1?auto=format&fit=crop&q=80&w=800",
    price: "2200",
    oldPrice: "2800",
    discount: "21% OFF",
    rating: 4.8
  },
  {
    id: 3,
    icon: Globe,
    title: "Digital Printed Lawn",
    category: "Summer Special",
    description: "Vibrant high-definition digital prints on premium soft lawn fabric.",
    longDescription: "Our Digital Printed Lawn collection brings a splash of color to your summer wardrobe. Lightweight and soft, these three-piece sets feature high-definition nature-inspired motifs combined with contemporary abstract designs.",
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800",
    price: "1850",
    oldPrice: "2500",
    discount: "26% OFF",
    rating: 4.9
  },
  {
    id: 4,
    icon: PenTool,
    title: "Mirror Work Georgette",
    category: "Party Wear",
    description: "Glimmering mirror work details on flowing chiffon georgette fabric.",
    longDescription: "Shine through every occasion with our Mirror Work Georgette sets. Meticulously hand-crafted mirror details adorn the neckline and hemline, creating a sophisticated look that captures light and attention beautifully.",
    image: "https://images.unsplash.com/photo-1620067332309-91890cf50811?auto=format&fit=crop&q=80&w=800",
    price: "4200",
    oldPrice: "5200",
    discount: "19% OFF",
    rating: 5.0
  }
];

interface ServicesProps {
  onOrderClick?: () => void;
}

export default function Services({ onOrderClick }: ServicesProps) {
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [selectedProduct, setSelectedProduct] = useState<typeof INITIAL_SERVICES[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const fileInputRefs = useRef<{ [key: number]: HTMLInputElement | null }>({});

  useEffect(() => {
    const saved = localStorage.getItem('sayla-services');
    if (saved) {
      const parsed = JSON.parse(saved);
      const merged = INITIAL_SERVICES.map(init => {
        const found = parsed.find((p: any) => p.id === init.id);
        return found ? { ...init, image: found.image } : init;
      });
      setServices(merged);
    }
  }, []);

  const handleImageChange = (id: number, newUrl: string) => {
    const updated = services.map(s => s.id === id ? { ...s, image: newUrl } : s);
    setServices(updated);
    localStorage.setItem('sayla-services', JSON.stringify(updated.map(s => ({ id: s.id, image: s.image }))));
  };

  const handleFileChange = (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleImageChange(id, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlChange = (id: number) => {
    const currentService = services.find(s => s.id === id);
    const url = prompt("পছন্দের ছবির লিঙ্ক (URL) দিন:", currentService?.image);
    if (url && url !== currentService?.image) {
      handleImageChange(id, url);
    }
  };

  const openProduct = (service: typeof INITIAL_SERVICES[0]) => {
    setSelectedProduct(service);
    setIsModalOpen(true);
  };

  return (
    <section id="services" className="py-32 px-6 md:px-12 bg-brand-light">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-8 text-brand-dark">
            Fashion <span className="text-brand-accent">Excellence</span>
          </h2>
          <div className="h-1 w-20 bg-brand-accent" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => {
            const discountPercentage = Math.round(
              ((Number(service.oldPrice) - Number(service.price)) / Number(service.oldPrice)) * 100
            );

            return (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => openProduct(service)}
                className="group bg-[#FDFCF9] rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-500 border border-black/[0.03] cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden relative rounded-xl bg-white mb-6">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Discount Badge */}
                  {discountPercentage > 0 && (
                    <div className="absolute top-4 left-4 z-20 bg-[#F27D26] text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                      {discountPercentage}% OFF
                    </div>
                  )}
                  
                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer z-10">
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      whileHover={{ scale: 1 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="px-6 py-3 bg-white text-brand-dark rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl flex items-center gap-2"
                    >
                      <Eye size={14} />
                      Quick View
                    </motion.div>
                  </div>
  
                  {/* Admin Controls */}
                  <div className="absolute top-4 right-4 flex flex-col gap-1 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      type="button"
                      onClick={(e) => { e.stopPropagation(); handleUrlChange(service.id); }}
                      className="p-2 bg-white/90 backdrop-blur rounded-full shadow-lg text-brand-dark hover:bg-brand-accent hover:text-white transition-all transform active:scale-95"
                    >
                      <LinkIcon size={14} />
                    </button>
                    <button 
                      type="button"
                      onClick={(e) => { e.stopPropagation(); fileInputRefs.current[service.id]?.click(); }}
                      className="p-2 bg-white/90 backdrop-blur rounded-full shadow-lg text-brand-dark hover:bg-brand-accent hover:text-white transition-all transform active:scale-95"
                    >
                      <Camera size={14} />
                    </button>
                    <input 
                      type="file" 
                      ref={el => fileInputRefs.current[service.id] = el}
                      onChange={(e) => handleFileChange(service.id, e)}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>
                </div>
                
                <div className="space-y-3 px-1 text-center">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-400 block">{service.category}</span>
                  <h3 className="text-lg font-bold text-brand-dark group-hover:text-[#F27D26] transition-colors line-clamp-1">{service.title}</h3>
                  
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-black text-brand-dark">৳{service.price}</span>
                      {Number(service.oldPrice) > Number(service.price) && (
                        <span className="text-sm text-neutral-300 line-through font-medium italic">৳{service.oldPrice}</span>
                      )}
                    </div>
                  </div>

                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onOrderClick?.();
                    }}
                    className="w-full py-3 mt-4 border border-black/5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] group-hover:bg-brand-dark group-hover:text-white transition-all duration-500"
                  >
                    Order Now
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ServiceDetailModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={selectedProduct as any}
        onOrderClick={() => {
          setIsModalOpen(false);
          onOrderClick?.();
        }}
      />
    </section>
  );
}
