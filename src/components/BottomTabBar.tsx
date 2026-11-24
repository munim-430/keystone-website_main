import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Home, Globe2, Wrench, ShieldCheck, FileText } from 'lucide-react';
import DemandOrderModal from './DemandOrderModal';

export default function BottomTabBar() {
  const { pathname } = useLocation();
  const [modalOpen, setModalOpen] = useState(false);

  const tabs = [
    { label: 'Overview', path: '/', icon: Home },
    { label: 'Corridors', path: '/#corridors', icon: Globe2 },
    { label: 'Trades', path: '/#trades', icon: Wrench },
    { label: 'Compliance', path: '/#compliance', icon: ShieldCheck },
  ];

  return (
    <>
      <nav 
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 border-t border-slate-200 backdrop-blur-lg shadow-lg"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="grid grid-cols-5 h-16 items-center px-1">
          {tabs.map(({ label, path, icon: Icon }) => {
            const active = path === '/' ? pathname === '/' : pathname === path;
            return (
              <a
                key={path}
                href={path}
                className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors ${
                  active ? 'text-[#03203D]' : 'text-slate-500 hover:text-[#03203D]'
                }`}
              >
                <Icon size={18} strokeWidth={active ? 2.5 : 2} className={active ? 'text-[#1E40AF]' : 'text-slate-400'} />
                <span>{label}</span>
              </a>
            );
          })}

          {/* Action Button: Demand Order — 10% Scarlet Red */}
          <button
            onClick={() => setModalOpen(true)}
            className="flex flex-col items-center justify-center gap-1 text-[10px] font-bold text-[#EB2F33] hover:text-[#D62226] transition-colors cursor-pointer"
          >
            <div className="bg-red-50 p-1.5 rounded-lg border border-red-200">
              <FileText size={16} className="text-[#EB2F33]" />
            </div>
            <span>Order Quota</span>
          </button>
        </div>
      </nav>

      <DemandOrderModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
