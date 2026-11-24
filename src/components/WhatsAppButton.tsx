import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageSquare, ShieldCheck } from 'lucide-react';
import { trackLeadEvent } from '../lib/leadCapture';
import { WHATSAPP_B2B, PHONE_DISPLAY } from '../constants';

export default function WhatsAppButton() {
  const [showPopup, setShowPopup] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dismissed) setShowPopup(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  const handleDismiss = () => {
    setShowPopup(false);
    setDismissed(true);
  };

  const handleWhatsAppClick = (placement: string) => {
    setShowPopup(false);
    void trackLeadEvent('whatsapp_clicked', { placement });
  };

  return (
    <div className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 flex flex-col items-end gap-3 font-sans">
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="bg-[#03203D] border border-[#639CC5]/30 rounded-2xl shadow-2xl p-4 max-w-[280px] relative text-slate-200"
          >
            <button
              onClick={handleDismiss}
              className="absolute top-2.5 right-2.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Dismiss B2B desk prompt"
            >
              <X size={15} />
            </button>

            <div className="flex items-center gap-2.5 mb-2.5 pr-4">
              <div className="bg-[#639CC5]/20 border border-[#639CC5]/40 p-1.5 rounded-lg text-[#639CC5]">
                <ShieldCheck size={16} />
              </div>
              <div>
                <p className="font-bold text-white text-xs font-display">B2B Deployment Desk</p>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  <span>Senior Director Online</span>
                </div>
              </div>
            </div>

            <div className="bg-[#011427] border border-[#639CC5]/20 rounded-xl p-2.5 mb-3 text-xs text-slate-300 leading-relaxed">
              Inquiring about European or GCC skilled workforce quotas? Connect directly with our institutional procurement officers.
            </div>

            <a
              href={WHATSAPP_B2B}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWhatsAppClick('b2b_popup')}
              className="block w-full bg-[#EB2F33] hover:bg-[#D62226] text-white text-center py-2 rounded-lg font-bold text-xs tracking-wider uppercase shadow-md transition-colors"
            >
              Connect with B2B Desk
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={WHATSAPP_B2B}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#03203D] border border-[#639CC5]/40 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center hover:border-[#639CC5] hover:bg-[#062F59] transition-all group relative"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        onClick={() => handleWhatsAppClick('b2b_floating_button')}
        aria-label="Chat with Keystone Overseas B2B Desk on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#639CC5] animate-ping opacity-20 pointer-events-none" />
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#639CC5] group-hover:fill-white transition-colors" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.526 5.845L.057 23.082a.75.75 0 00.94.94l5.237-1.469A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.667-.523-5.184-1.432l-.371-.22-3.848 1.079 1.079-3.848-.22-.371A9.955 9.955 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
      </motion.a>
    </div>
  );
}
