import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#011427]/95 border-t border-[#639CC5]/20 backdrop-blur-lg shadow-2xl"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="grid grid-cols-5 h-16 items-center px-1">
          {tabs.map(({ label, path, icon: Icon }) => {
            const active = path === '/' ? pathname === '/' : pathname === path;
            return (
              <a
                key={path}
                href={path}
                className={`flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors ${
                  active ? 'text-[#639CC5]' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon size={18} strokeWidth={active ? 2.5 : 2} />
                <span>{label}</span>
              </a>
            );
          })}

          {/* Action Button: Demand Order */}
          <button
            onClick={() => setModalOpen(true)}
            className="flex flex-col items-center justify-center gap-1 text-[10px] font-bold text-[#EB2F33] hover:text-[#ff474b] transition-colors cursor-pointer"
          >
            <div className="bg-[#EB2F33]/15 p-1 rounded-lg border border-[#EB2F33]/40">
              <FileText size={18} className="text-[#EB2F33]" />
            </div>
            <span>Order Quota</span>
          </button>
        </div>
      </nav>

      <DemandOrderModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
