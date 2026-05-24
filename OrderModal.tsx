import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, CheckCircle2 } from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose }) => {
  const [orderStep, setOrderStep] = useState<'details' | 'payment'>('details');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    size: '',
    paymentMethod: '',
    transactionId: '',
    senderNumber: '',
    frontImage: null as string | null,
    backImage: null as string | null,
    ornaImage: null as string | null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const frontInputRef = useRef<HTMLInputElement>(null);
  const backInputRef = useRef<HTMLInputElement>(null);
  const ornaInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'front' | 'back' | 'orna') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ 
          ...prev, 
          [`${type}Image`]: reader.result as string 
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const goToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderStep('payment');
  };

  const getWhatsAppMessage = () => {
    const attachments = [];
    if (formData.frontImage) attachments.push('Front-Part');
    if (formData.backImage) attachments.push('Back-Part');
    if (formData.ornaImage) attachments.push('Orna/Dupatta');

    let message = `*New Order from Sayla Fashion*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Address:* ${formData.address}\n` +
      `*Size:* ${formData.size}\n` +
      `*Payment Method:* ${formData.paymentMethod}\n`;

    if (formData.paymentMethod !== 'Cash on Delivery') {
      message += `*Paid From:* ${formData.senderNumber}\n` +
                 `*Transaction ID:* ${formData.transactionId}\n`;
    }

    if (attachments.length > 0) {
      message += `\n*Attachments:* ${attachments.join(', ')}`;
    }

    return encodeURIComponent(message);
  };

  const whatsappUrl = `https://wa.me/8801764753051?text=${getWhatsAppMessage()}`;

  const handleSubmit = (e: React.MouseEvent) => {
    // We'll still show the success state when they click the link
    setIsSubmitted(true);
    
    // Auto-close and reset after some time
    setTimeout(() => {
      onClose();
      setIsSubmitted(false);
      setOrderStep('details');
      setFormData({ 
        name: '', 
        phone: '', 
        address: '', 
        size: '', 
        paymentMethod: '',
        transactionId: '',
        senderNumber: '',
        frontImage: null,
        backImage: null,
        ornaImage: null 
      });
    }, 5000);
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
            className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-xl bg-[#FDFCF9] rounded-3xl shadow-2xl my-auto"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 transition-colors z-10"
            >
              <X size={20} className="text-brand-dark" />
            </button>

            <div className="p-8 md:p-12">
              {!isSubmitted ? (
                <>
                  {orderStep === 'details' ? (
                    <>
                      <div className="mb-12">
                        <div className="flex items-center gap-2 mb-2">
                           <span className="w-8 h-8 rounded-full bg-brand-dark text-white flex items-center justify-center text-xs font-bold">1</span>
                           <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-dark">Shipping Details</span>
                        </div>
                        <h2 className="text-3xl font-bold uppercase tracking-tighter text-brand-dark">Placement Order</h2>
                        <p className="text-sm text-neutral-500 mt-2">Fill in your details to continue to payment.</p>
                      </div>

                      <form onSubmit={goToPayment} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Full Name</label>
                            <input 
                              required
                              type="text" 
                              value={formData.name}
                              onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                              className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent transition-colors outline-none font-medium placeholder:text-black/10"
                              placeholder="Your Name"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Phone Number</label>
                            <input 
                              required
                              type="tel" 
                              value={formData.phone}
                              onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                              className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent transition-colors outline-none font-medium placeholder:text-black/10"
                              placeholder="01XXX XXXXXX"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Delivery Address</label>
                          <textarea 
                            required
                            rows={2}
                            value={formData.address}
                            onChange={e => setFormData(p => ({ ...p, address: e.target.value }))}
                            className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent transition-colors outline-none font-medium resize-none placeholder:text-black/10"
                            placeholder="House, Area, City"
                          />
                        </div>

                        <div className="space-y-4">
                          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Dress Side Photos (Optional)</label>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-2 text-center">
                              <button 
                                type="button"
                                onClick={() => frontInputRef.current?.click()}
                                className="w-full h-[80px] border border-dashed border-black/10 rounded-xl flex flex-col items-center justify-center gap-2 group hover:border-brand-accent transition-colors overflow-hidden relative bg-white"
                              >
                                {formData.frontImage ? (
                                  <img src={formData.frontImage} className="w-full h-full object-cover" alt="Front" />
                                ) : (
                                  <>
                                    <Upload size={16} className="text-neutral-300 group-hover:text-brand-accent" />
                                    <span className="text-[9px] font-bold uppercase tracking-widest text-neutral-400">Front Part</span>
                                  </>
                                )}
                              </button>
                              <input type="file" ref={frontInputRef} onChange={e => handleImageChange(e, 'front')} accept="image/*" className="hidden" />
                            </div>

                            <div className="space-y-2 text-center">
                              <button 
                                type="button"
                                onClick={() => backInputRef.current?.click()}
                                className="w-full h-[80px] border border-dashed border-black/10 rounded-xl flex flex-col items-center justify-center gap-2 group hover:border-brand-accent transition-colors overflow-hidden relative bg-white"
                              >
                                {formData.backImage ? (
                                  <img src={formData.backImage} className="w-full h-full object-cover" alt="Back" />
                                ) : (
                                  <>
                                    <Upload size={16} className="text-neutral-300 group-hover:text-brand-accent" />
                                    <span className="text-[9px] font-bold uppercase tracking-widest text-neutral-400">Back Part</span>
                                  </>
                                )}
                              </button>
                              <input type="file" ref={backInputRef} onChange={e => handleImageChange(e, 'back')} accept="image/*" className="hidden" />
                            </div>

                            <div className="space-y-2 text-center">
                              <button 
                                type="button"
                                onClick={() => ornaInputRef.current?.click()}
                                className="w-full h-[80px] border border-dashed border-black/10 rounded-xl flex flex-col items-center justify-center gap-2 group hover:border-brand-accent transition-colors overflow-hidden relative bg-white"
                              >
                                {formData.ornaImage ? (
                                  <img src={formData.ornaImage} className="w-full h-full object-cover" alt="Orna" />
                                ) : (
                                  <>
                                    <Upload size={16} className="text-neutral-300 group-hover:text-brand-accent" />
                                    <span className="text-[9px] font-bold uppercase tracking-widest text-neutral-400">Orna/Dupatta</span>
                                  </>
                                )}
                              </button>
                              <input type="file" ref={ornaInputRef} onChange={e => handleImageChange(e, 'orna')} accept="image/*" className="hidden" />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Select Size</label>
                          <select 
                            required
                            value={formData.size}
                            onChange={e => setFormData(p => ({ ...p, size: e.target.value }))}
                            className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent transition-colors outline-none font-medium appearance-none"
                          >
                            <option value="">Choose Size</option>
                            <option value="S">Small (S)</option>
                            <option value="M">Medium (M)</option>
                            <option value="L">Large (L)</option>
                            <option value="XL">Extra Large (XL)</option>
                            <option value="Custom">Custom Measurements</option>
                          </select>
                        </div>

                        <button 
                          type="submit"
                          className="w-full py-4 bg-brand-dark text-white rounded-xl font-bold uppercase tracking-widest hover:bg-brand-accent transition-all flex items-center justify-center gap-2 mt-4 shadow-xl shadow-brand-dark/10"
                        >
                          Next Step: Payment
                        </button>
                      </form>
                    </>
                  ) : (
                    <>
                      <div className="mb-12">
                        <button 
                          onClick={() => setOrderStep('details')}
                          className="text-[10px] font-bold uppercase tracking-widest text-brand-accent mb-4 block hover:underline"
                        >
                          ← Back to Details
                        </button>
                        <div className="flex items-center gap-2 mb-2">
                           <span className="w-8 h-8 rounded-full bg-brand-dark text-white flex items-center justify-center text-xs font-bold">2</span>
                           <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-dark">Payment Method</span>
                        </div>
                        <h2 className="text-3xl font-bold uppercase tracking-tighter text-brand-dark">Choose Payment</h2>
                        <p className="text-sm text-neutral-500 mt-2">Select your preferred payment method to complete order.</p>
                      </div>

                      <div className="space-y-4">
                        {[
                          { id: 'bkash', name: 'bKash', info: 'Merchant Account: 01764753051', color: '#E2136E' },
                          { id: 'nagad', name: 'Nagad', info: 'Personal Account: 01764753051', color: '#F27D26' },
                          { id: 'cod', name: 'Cash on Delivery', info: 'Pay when you receive the product.', color: '#000000' }
                        ].map((method) => (
                          <div 
                            key={method.id}
                            onClick={() => setFormData(p => ({ ...p, paymentMethod: method.name }))}
                            className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between group ${
                              formData.paymentMethod === method.name 
                                ? 'border-brand-dark bg-white shadow-lg' 
                                : 'border-black/5 bg-black/5 hover:border-black/10'
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <div 
                                className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-xs uppercase"
                                style={{ backgroundColor: method.color }}
                              >
                                {method.name[0]}
                              </div>
                              <div>
                                <h4 className="font-bold text-brand-dark uppercase tracking-tight">{method.name}</h4>
                                <p className="text-[10px] text-neutral-400 font-medium">{method.info}</p>
                              </div>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                              formData.paymentMethod === method.name ? 'border-brand-dark bg-brand-dark' : 'border-black/10'
                            }`}>
                              {formData.paymentMethod === method.name && <CheckCircle2 size={14} className="text-white" />}
                            </div>
                          </div>
                        ))}

                        {formData.paymentMethod && (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-4"
                          >
                            <div className="p-6 bg-brand-accent/10 rounded-2xl border border-brand-accent/20">
                              <h5 className="text-xs font-black uppercase tracking-widest text-brand-accent mb-3">Payment Instructions</h5>
                              <p className="text-base text-brand-dark leading-relaxed font-bold">
                                {formData.paymentMethod === 'Cash on Delivery' 
                                  ? "No advance payment needed. Our representative will collect the money during delivery." 
                                  : `Please send the amount to ${formData.paymentMethod === 'bKash' ? '01764753051 (Merchant)' : '01764753051 (Personal)'} via ${formData.paymentMethod} Send Money. After payment, fill in the details below.`}
                              </p>
                            </div>

                            {formData.paymentMethod !== 'Cash on Delivery' && (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Payment Number</label>
                                  <input 
                                    required
                                    type="tel" 
                                    value={formData.senderNumber}
                                    onChange={e => setFormData(p => ({ ...p, senderNumber: e.target.value }))}
                                    className="w-full bg-white border border-black/5 rounded-xl px-4 py-3 focus:border-brand-accent transition-colors outline-none font-medium placeholder:text-black/10 text-sm"
                                    placeholder="Your bKash/Nagad No."
                                  />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Transaction ID (TrxID)</label>
                                  <input 
                                    required
                                    type="text" 
                                    value={formData.transactionId}
                                    onChange={e => setFormData(p => ({ ...p, transactionId: e.target.value }))}
                                    className="w-full bg-white border border-black/5 rounded-xl px-4 py-3 focus:border-brand-accent transition-colors outline-none font-medium placeholder:text-black/10 text-sm"
                                    placeholder="e.g. 8N7X2K9L"
                                  />
                                </div>
                              </div>
                            )}
                          </motion.div>
                        )}

                        <a 
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            if (isSubmitting || !formData.paymentMethod || (formData.paymentMethod !== 'Cash on Delivery' && (!formData.senderNumber || !formData.transactionId))) {
                              e.preventDefault();
                              return;
                            }
                            handleSubmit(e);
                          }}
                          className={`w-full py-4 bg-brand-dark text-white rounded-xl font-bold uppercase tracking-widest hover:bg-brand-accent transition-all flex items-center justify-center gap-2 mt-8 shadow-xl shadow-brand-dark/10 ${
                            (!formData.paymentMethod || (formData.paymentMethod !== 'Cash on Delivery' && (!formData.senderNumber || !formData.transactionId))) 
                              ? 'opacity-30 cursor-not-allowed' 
                              : ''
                          }`}
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                          </svg>
                          Confirm & Order via WhatsApp
                        </a>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 px-6 text-center space-y-6 bg-brand-accent/5 rounded-3xl border border-brand-accent/20"
                >
                  <div className="flex justify-center">
                    <div className="w-20 h-20 rounded-full bg-brand-accent/20 flex items-center justify-center animate-pulse">
                      <CheckCircle2 size={40} className="text-brand-accent" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold uppercase tracking-tighter text-brand-dark">Order Success!</h2>
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-accent">Thank You For Your Order</p>
                  </div>
                  <p className="text-sm text-neutral-600 max-w-xs mx-auto leading-relaxed font-medium">
                    Your design has been received. You are being redirected to WhatsApp to finalize the process...
                  </p>
                  <div className="pt-6">
                    <button 
                      onClick={onClose}
                      className="px-8 py-3 bg-brand-dark text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-brand-accent transition-all shadow-lg"
                    >
                      Close Window
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
