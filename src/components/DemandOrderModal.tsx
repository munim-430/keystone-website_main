import React, { useState } from 'react';
import { X, Send, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

interface DemandOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCountry?: string;
}

export default function DemandOrderModal({ isOpen, onClose, defaultCountry = 'Romania' }: DemandOrderModalProps) {
  const [companyName, setCompanyName] = useState('');
  const [country, setCountry] = useState(defaultCountry);
  const [trades, setTrades] = useState('');
  const [headcount, setHeadcount] = useState('25-50 workers');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `🏛️ NEW B2B MANPOWER DEMAND INQUIRY:\n` +
      `• Company: ${companyName}\n` +
      `• Destination: ${country}\n` +
      `• Trades Needed: ${trades}\n` +
      `• Headcount: ${headcount}\n` +
      `• Contact Person: ${contactName}\n` +
      `• Work Email: ${email}\n` +
      `• Phone/WhatsApp: ${phone}\n` +
      `Please provide our procurement team with your recruitment SLA and deployment proposal.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#03203D]/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xl text-slate-800">
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-[#03203D] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-[#03203D]">Demand Inquiry Transmitted</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Our B2B Corporate Desk has received your parameters. A dedicated corridor director will review your demand specifications and respond within 4 business hours.
            </p>
            <button 
              onClick={() => { setSubmitted(false); onClose(); }}
              className="mt-4 px-6 py-2.5 bg-[#EB2F33] hover:bg-[#D62226] text-white font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Close Window
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[#03203D] text-xs font-mono font-medium mb-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#EB2F33]" />
                <span>CONFIDENTIAL B2B PROCUREMENT GATEWAY</span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#03203D] font-display">Request Manpower Allocation</h2>
              <p className="text-xs text-slate-500 mt-1">
                Direct demand processing for European staffing aggregators and direct civil/industrial employers.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-1">Company / Group Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g., Strabag Construction S.R.L."
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-[#03203D] placeholder-slate-400 focus:outline-none focus:border-[#03203D] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-1">Target Destination</label>
                  <select 
                    value={country} 
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-[#03203D] focus:outline-none focus:border-[#03203D] focus:bg-white"
                  >
                    <option value="Romania">Romania (EU — IGI Quota)</option>
                    <option value="Poland">Poland (EU Schengen — Voivodeship Type A)</option>
                    <option value="Italy">Italy (EU Schengen — Decreto Flussi)</option>
                    <option value="Saudi Arabia">Saudi Arabia (KSA Vision 2030 / Qiwa)</option>
                    <option value="Malaysia">Malaysia (KESUMA / JTKSM Sec 60K)</option>
                    <option value="Other Europe">Other EU Corridor</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-1">Required Trades & Skills</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. 6G Welders, Formwork, CNC"
                    value={trades}
                    onChange={(e) => setTrades(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-[#03203D] placeholder-slate-400 focus:outline-none focus:border-[#03203D] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-1">Estimated Quota Headcount</label>
                  <select 
                    value={headcount} 
                    onChange={(e) => setHeadcount(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-[#03203D] focus:outline-none focus:border-[#03203D] focus:bg-white"
                  >
                    <option value="10-25 workers">10 – 25 Workers (Initial Batch)</option>
                    <option value="25-50 workers">25 – 50 Workers</option>
                    <option value="50-100 workers">50 – 100 Workers (Multi-Corridor)</option>
                    <option value="100-500 workers">100 – 500 Workers (Giga Project)</option>
                    <option value="500+ workers">500+ Workers (Long-Term Framework)</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-1">Contact Officer</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Full Name"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-[#03203D] placeholder-slate-400 focus:outline-none focus:border-[#03203D] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-1">Official Work Email</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="procurement@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-[#03203D] placeholder-slate-400 focus:outline-none focus:border-[#03203D] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#03203D] uppercase tracking-wider mb-1">Phone / WhatsApp</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="+40 700 000 000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-[#03203D] placeholder-slate-400 focus:outline-none focus:border-[#03203D] focus:bg-white"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full py-3.5 bg-[#EB2F33] hover:bg-[#D62226] text-white font-bold text-sm tracking-wide rounded-lg shadow-md hover:shadow-red-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Official Manpower Demand Order</span>
                </button>
                <p className="text-[11px] text-center text-slate-500 mt-2">
                  All contracts execute under the statutory Employer Pays Principle and BMET government attestation standards.
                </p>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
