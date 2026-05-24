import { motion, AnimatePresence } from 'motion/react';
import React, { useRef, useState, useEffect } from 'react';
import { ArrowUpRight, Camera, Edit3, Eye, Trash2, Plus } from 'lucide-react';
import ProjectEditModal from './ProjectEditModal';
import { ProductDetailModal } from './ProductDetailModal';

const INITIAL_PROJECTS = [
  {
    id: 1,
    title: "Floral Silk Luxe",
    category: "Luxury Silk",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "5800",
    discountPrice: "4930",
  },
  {
    id: 2,
    title: "Organic Cotton Print",
    category: "Cotton Classics",
    image: "https://images.unsplash.com/photo-1610030469668-3f5f3e4c4bd1?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "2400",
    discountPrice: "1920",
  },
  {
    id: 3,
    title: "Royal Velvet Evening",
    category: "Winter Party",
    image: "https://images.unsplash.com/photo-1620067332309-91890cf50811?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "8500",
    discountPrice: "7225",
  },
  {
    id: 4,
    title: "Digital Bloom Lawn",
    category: "Summer 2026",
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "2800",
    discountPrice: "2240",
  },
  {
    id: 5,
    title: "Ivory Pearl Organza",
    category: "Wedding Edition",
    image: "https://images.unsplash.com/photo-1518714059170-2a5ce483716d?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "6500",
    discountPrice: "5525",
  },
  {
    id: 6,
    title: "Amber Block Print",
    category: "Daily Wear",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "2100",
    discountPrice: "1785",
  },
  {
    id: 7,
    title: "Cerulean Sky Lawn",
    category: "Summer Collection",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "3200",
    discountPrice: "2720",
  },
  {
    id: 8,
    title: "Rose Quartz Chiffon",
    category: "Evening Charm",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "4800",
    discountPrice: "3840",
  },
  {
    id: 9,
    title: "Emerald Forest Silk",
    category: "Luxury Wear",
    image: "https://images.unsplash.com/photo-1520006403993-4713f01c3b26?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "5500",
    discountPrice: "4675",
  },
  {
    id: 10,
    title: "Crimson Red Georgette",
    category: "Party Wear",
    image: "https://images.unsplash.com/photo-1518714059170-2a5ce483716d?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "4200",
    discountPrice: "3570",
  },
  {
    id: 11,
    title: "Mocha Brown Linen",
    category: "Casual Comfort",
    image: "https://images.unsplash.com/photo-1520975916090-310595605f29?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "2800",
    discountPrice: "2380",
  },
  {
    id: 12,
    title: "Sapphire Handwork",
    category: "Special Occasion",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "7200",
    discountPrice: "6120",
  },
  {
    id: 13,
    title: "Midnight Star Chiffon",
    category: "Party Glam",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "8800",
    discountPrice: "7480",
  },
  {
    id: 14,
    title: "Lavender Dream Lawn",
    category: "Daily Chic",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "2600",
    discountPrice: "2210",
  },
  {
    id: 15,
    title: "Gold Dust Organza",
    category: "Royal Collection",
    image: "https://images.unsplash.com/photo-1533444555024-949ec3646698?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "9500",
    discountPrice: "8075",
  },
  {
    id: 16,
    title: "Peach Blossom Cotton",
    category: "Summer Breeze",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200",
    realImage: "",
    originalPrice: "2300",
    discountPrice: "1840",
  }
];

interface Product {
  id: number;
  title: string;
  category: string;
  image: string;
  realImage: string;
  originalPrice: string;
  discountPrice: string;
}

interface ProjectCardProps {
  project: Product;
  index: number;
  isAdmin: boolean;
  onImageChange: (id: number, field: 'image' | 'realImage', newUrl: string) => void;
  onProjectUpdate: (id: number, updates: Partial<Product>) => void;
  onDelete: (id: number) => void;
  onOrderClick: () => void;
  onShowDetails: (project: Product) => void;
  key?: React.Key;
}

function ProjectCard({ project, index, isAdmin, onImageChange, onProjectUpdate, onDelete, onOrderClick, onShowDetails }: ProjectCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(project.id, 'image', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const discountPercentage = Math.round(
    ((Number(project.originalPrice) - Number(project.discountPrice)) / Number(project.originalPrice)) * 100
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="group bg-[#FDFCF9] rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-500 border border-black/[0.03]"
    >
      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-white mb-6">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
          onClick={() => onShowDetails(project)}
        />
        
        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <div className="absolute top-4 left-4 z-20 bg-[#F27D26] text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
            {discountPercentage}% OFF
          </div>
        )}

        {/* Admin Controls */}
        {isAdmin && (
          <div className="absolute top-4 right-4 flex flex-col gap-2 z-30">
            <button 
              onClick={(e) => { e.stopPropagation(); setIsEditModalOpen(true); }}
              className="p-2.5 bg-white/90 backdrop-blur rounded-full text-brand-dark hover:bg-brand-accent hover:text-white transition-all shadow-md"
            >
              <Edit3 size={16} />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
              className="p-2.5 bg-white/90 backdrop-blur rounded-full text-brand-dark hover:bg-brand-accent hover:text-white transition-all shadow-md"
            >
              <Camera size={16} />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); if(confirm('Delete product?')) onDelete(project.id); }}
              className="p-2.5 bg-white/90 backdrop-blur rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-md"
            >
              <Trash2 size={16} />
            </button>
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </div>
        )}

        {/* Quick View Overlay */}
        <div 
          onClick={() => onShowDetails(project)}
          className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer z-10"
        >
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
      </div>

      <div className="space-y-3 px-1 text-center">
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-400 block">{project.category}</span>
        <h3 className="text-lg font-bold text-brand-dark group-hover:text-[#F27D26] transition-colors line-clamp-1">{project.title}</h3>
        
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-3">
            <span className="text-xl font-black text-brand-dark">৳{project.discountPrice}</span>
            {Number(project.originalPrice) > Number(project.discountPrice) && (
              <span className="text-sm text-neutral-300 line-through font-medium">৳{project.originalPrice}</span>
            )}
          </div>
          {discountPercentage > 0 && (
            <span className="text-[10px] font-bold text-[#F27D26] uppercase tracking-wider mt-1">
              You Save ৳{Number(project.originalPrice) - Number(project.discountPrice)}
            </span>
          )}
        </div>

        <button 
          onClick={(e) => { e.stopPropagation(); onOrderClick(); }}
          className="w-full py-3 mt-4 border border-black/5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] group-hover:bg-brand-dark group-hover:text-white transition-all duration-500"
        >
          Order Now
        </button>
      </div>

      <ProjectEditModal 
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        project={project as any}
        onSave={(updates) => onProjectUpdate(project.id, updates)}
      />
    </motion.div>
  );
}

export default function WorkGrid({ onOrderClick, isAdmin }: { onOrderClick: () => void, isAdmin: boolean }) {
  const [projects, setProjects] = useState<Product[]>(INITIAL_PROJECTS);
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('sayla-projects-v2');
    if (saved) {
      setProjects(JSON.parse(saved));
    }
  }, []);

  const handleImageChange = (id: number, field: 'image' | 'realImage', newUrl: string) => {
    const updated = projects.map(p => p.id === id ? { ...p, [field]: newUrl } : p);
    setProjects(updated);
    localStorage.setItem('sayla-projects-v2', JSON.stringify(updated));
  };

  const handleProjectUpdate = (id: number, updates: Partial<Product>) => {
    const updated = projects.map(p => p.id === id ? { ...p, ...updates } : p);
    setProjects(updated);
    localStorage.setItem('sayla-projects-v2', JSON.stringify(updated));
  };

  const handleDelete = (id: number) => {
    const updated = projects.filter(p => p.id !== id);
    setProjects(updated);
    localStorage.setItem('sayla-projects-v2', JSON.stringify(updated));
  };

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 3);
  };

  return (
    <section id="works" className="py-24 px-6 md:px-12 bg-[#F9F7F2]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-brand-dark"
          >
            Explore More Collections
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-neutral-400 text-xs md:text-sm uppercase tracking-[0.3em] font-medium"
          >
            Discover our handpicked collections for you
          </motion.p>
          <div className="w-12 h-[2px] bg-[#F27D26] mx-auto mt-6" />
        </div>

        <div id="productGrid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {projects.slice(0, visibleCount).map((product, i) => (
              <ProjectCard 
                key={product.id} 
                project={product} 
                index={i} 
                isAdmin={isAdmin}
                onImageChange={handleImageChange}
                onProjectUpdate={handleProjectUpdate}
                onDelete={handleDelete}
                onOrderClick={onOrderClick}
                onShowDetails={(p) => {
                  setSelectedProduct(p);
                  setIsDetailModalOpen(true);
                }}
              />
            ))}
          </AnimatePresence>
        </div>

        {visibleCount < projects.length && (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-20 text-center"
          >
            <button 
              onClick={handleLoadMore}
              className="group px-12 py-5 bg-brand-dark text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#F27D26] transition-all duration-500 shadow-xl shadow-black/10 flex items-center justify-center gap-3 mx-auto"
            >
              Load More Products
              <Plus size={14} className="group-hover:rotate-90 transition-transform duration-500" />
            </button>
          </motion.div>
        )}

        <ProductDetailModal
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          product={selectedProduct as any}
          onOrderClick={onOrderClick}
        />
      </div>
    </section>
  );
}
