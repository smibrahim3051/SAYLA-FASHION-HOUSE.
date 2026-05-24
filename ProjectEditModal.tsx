import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  realImage: string;
  originalPrice: string;
  discountPrice: string;
}

interface ProjectEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
  onSave: (updates: Partial<Project>) => void;
}

export default function ProjectEditModal({ isOpen, onClose, project, onSave }: ProjectEditModalProps) {
  const [formData, setFormData] = useState({
    title: project.title,
    category: project.category,
    originalPrice: project.originalPrice,
    discountPrice: project.discountPrice,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-center items-start md:items-center p-4 md:p-8 overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-dark/20 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl z-10 my-auto"
          >
            <div className="px-8 py-6 border-b border-neutral-100 flex justify-between items-center bg-neutral-50/50">
              <div>
                <h3 className="text-xl font-bold text-brand-dark tracking-tight uppercase">Edit Product Details</h3>
                <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest mt-1">Management Console</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-neutral-200"
              >
                <X size={20} className="text-neutral-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Dress Name</label>
                <input 
                  type="text"
                  value={formData.title}
                  onChange={e => setFormData(p => ({ ...p, title: e.target.value }))}
                  className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent transition-colors outline-none font-medium"
                  placeholder="Enter Dress Title"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Category</label>
                <input 
                  type="text"
                  value={formData.category}
                  onChange={e => setFormData(p => ({ ...p, category: e.target.value }))}
                  className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent transition-colors outline-none font-medium"
                  placeholder="Enter Category (e.g. Winter Collection)"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Regular Price (৳)</label>
                  <input 
                    type="number"
                    value={formData.originalPrice}
                    onChange={e => setFormData(p => ({ ...p, originalPrice: e.target.value }))}
                    className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent transition-colors outline-none font-medium"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Sale Price (৳)</label>
                  <input 
                    type="number"
                    value={formData.discountPrice}
                    onChange={e => setFormData(p => ({ ...p, discountPrice: e.target.value }))}
                    className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent transition-colors outline-none font-medium"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full h-14 bg-brand-dark text-white rounded-xl font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-accent transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 shadow-xl shadow-black/10 hover:shadow-brand-accent/20"
                >
                  <Save size={18} />
                  Save Changes
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
