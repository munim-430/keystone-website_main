import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import BottomTabBar from '../components/BottomTabBar';
import { ComplianceStrip, StructuredData } from '../components/TrustAndSchema';

export default function B2BLayout() {
  return (
    <div className="min-h-screen bg-[#03203D] text-slate-100 font-sans selection:bg-[#639CC5]/30 selection:text-white flex flex-col justify-between">
      <StructuredData />
      <div>
        <Navbar />
        <main>
          <Outlet />
        </main>
      </div>
      <div>
        <ComplianceStrip />
        <Footer />
      </div>
      <WhatsAppButton />
      <BottomTabBar />
    </div>
  );
}
