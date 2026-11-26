import React, { useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, FileCheck2 } from 'lucide-react';
import { 
  BRAND_NAME, 
  B2B_EMAIL, 
  PHONE_DISPLAY, 
  OFFICE_ADDRESS, 
  TRADE_LICENSE,
  RECRUITING_LICENSE, 
  BMET_CLEARANCE 
} from '../constants';

const DueDiligenceModal = lazy(() => import('./DueDiligenceModal'));

export default function Footer() {
  const [dueDiligenceOpen, setDueDiligenceOpen] = useState(false);
  return (
    <footer className="bg-[#011427] text-slate-400 text-sm border-t border-[#639CC5]/20 pt-16 pb-12 px-4 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#639CC5]/15">
        {/* Brand & Corporate Overview */}
        <div className="lg:col-span-2 space-y-4">
          <Link to="/" className="inline-block group">
            <img 
              src="/logo.svg" 
              alt="Keystone Overseas" 
              width="1374"
              height="588"
              className="h-11 w-auto object-contain transition-transform group-hover:scale-102"
            />
          </Link>
          <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
            Government-registered technical workforce consultancy in Dhaka operating as an authorized sub-agent and screening partner under BMET Recruiting License RL-1840 for European and GCC contractors.
          </p>
          <div className="space-y-1 font-mono text-[11px] text-[#639CC5]">
            <p>• {TRADE_LICENSE}</p>
            <p>• {RECRUITING_LICENSE}</p>
            <p>• {BMET_CLEARANCE}</p>
          </div>
        </div>

        {/* Dedicated European & GCC Corridors */}
        <div>
          <p className="text-xs font-bold text-white uppercase tracking-wider font-mono mb-4">European & GCC Corridors</p>
          <ul className="space-y-2.5 text-xs">
            <li><Link to="/romania" className="hover:text-white transition-colors">🇷🇴 Romania (IGI Aviz de Muncă)</Link></li>
            <li><Link to="/poland" className="hover:text-white transition-colors">🇵🇱 Poland (Voivodeship Type A)</Link></li>
            <li><Link to="/italy" className="hover:text-white transition-colors">🇮🇹 Italy (Decreto Flussi Quotas)</Link></li>
            <li><Link to="/saudi-arabia" className="hover:text-white transition-colors">🇸🇦 Saudi Arabia (Vision 2030)</Link></li>
            <li><Link to="/malaysia" className="hover:text-white transition-colors">🇲🇾 Malaysia (KESUMA / JTKSM)</Link></li>
          </ul>
        </div>

        {/* Industrial Trade Matrices */}
        <div>
          <p className="text-xs font-bold text-white uppercase tracking-wider font-mono mb-4">Certified Trade Sectors</p>
          <ul className="space-y-2.5 text-xs">
            <li><a href="/#trades" className="hover:text-white transition-colors">3G/4G/6G Certified Welders</a></li>
            <li><a href="/#trades" className="hover:text-white transition-colors">CNC Machinists & Lathe Techs</a></li>
            <li><a href="/#trades" className="hover:text-white transition-colors">Civil Formwork & Steel Fixers</a></li>
            <li><a href="/#trades" className="hover:text-white transition-colors">Category C/CE Heavy Drivers</a></li>
            <li><a href="/#trades" className="hover:text-white transition-colors">High-Bay Warehouse Operators</a></li>
            <li><a href="/#trades" className="hover:text-white transition-colors">BTEB Certified Caregivers</a></li>
          </ul>
        </div>

        {/* Headquarters & Procurement Desk */}
        <div>
          <p className="text-xs font-bold text-white uppercase tracking-wider font-mono mb-4">Dhaka Headquarters</p>
          <div className="space-y-3 text-xs">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#639CC5] shrink-0 mt-0.5" />
              <p className="text-slate-300 leading-snug">{OFFICE_ADDRESS}</p>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#639CC5] shrink-0" />
              <a href={`mailto:${B2B_EMAIL}`} className="text-slate-300 hover:text-white">{B2B_EMAIL}</a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#EB2F33] shrink-0" />
              <a href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`} className="text-white font-semibold">{PHONE_DISPLAY}</a>
            </div>
          </div>
        </div>
      </div>

      {/* Legal & Governance Line */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <div>
          <p>© {new Date().getFullYear()} {BRAND_NAME}. Licensed under the Emigration Ordinance and BMET regulations.</p>
        </div>
        <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
          <Link to="/candidate" className="text-[#639CC5] hover:text-white transition-colors font-medium">
            Candidate Portal (কারিগরি প্রার্থী পোর্টাল)
          </Link>
          <span>•</span>
          <Link to="/success-stories" className="text-slate-400 hover:text-white transition-colors">
            Success Stories
          </Link>
          <span>•</span>
          <Link to="/privacy" className="text-slate-400 hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <span>•</span>
          <Link to="/terms" className="text-slate-400 hover:text-white transition-colors">
            Terms of Service
          </Link>
          <span>•</span>
          <button
            type="button"
            onClick={() => setDueDiligenceOpen(true)}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors font-medium cursor-pointer"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-[#639CC5]" />
            <span>Board Compliance Dossier (PDF)</span>
          </button>
          <span>•</span>
          <span className="text-slate-400">100% Auditable Dossiers</span>
        </div>
      </div>

      {/* Subtle Sister Concern Statement (Strictly isolated from main navigation) */}
      <div className="max-w-7xl mx-auto mt-4 pt-4 border-t border-[#639CC5]/10 text-center text-[11px] text-slate-500">
        Keystone Overseas is a Dhaka-registered consultancy (DSCC TRAD/DSCC/020645/2026) and authorized sub-agent operating under BMET Recruiting License RL-1840. Sister concern divisions within the Keystone Group ecosystem: 
        <a href="https://keystoneacademy.bd" target="_blank" rel="noreferrer" className="text-[#639CC5] hover:underline ml-1">Keystone Academy (Higher Education)</a> · 
        <a href="https://kstravels.bd" target="_blank" rel="noreferrer" className="text-[#639CC5] hover:underline ml-1">KS Travels (Logistics & Tours)</a>.
      </div>

      {dueDiligenceOpen && (
        <Suspense fallback={null}>
          <DueDiligenceModal
            isOpen={dueDiligenceOpen}
            onClose={() => setDueDiligenceOpen(false)}
          />
        </Suspense>
      )}
    </footer>
  );
}
