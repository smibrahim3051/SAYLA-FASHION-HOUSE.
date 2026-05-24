import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (password: string) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(password);
    setPassword('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl relative border border-black/5"
            id="adminLogin"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="text-brand-accent" size={28} />
              </div>
              <h2 className="text-2xl font-bold tracking-tight uppercase">Admin Access</h2>
              <p className="text-sm text-brand-dark/50 mt-2">Enter restricted area password</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                  className="w-full px-6 py-4 bg-black/[0.03] border border-black/5 rounded-xl text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all font-mono"
                  autoFocus
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-brand-dark text-white text-xs font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-brand-accent transition-all transform active:scale-95"
              >
                Unlock
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
