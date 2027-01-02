import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ContactModal } from '../components/ContactModal';
import { UnitProvider } from '../context/UnitContext';

export const RootLayout: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const location = useLocation();

  // Scroll to top on navigation
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [location.pathname]);

  return (
    <UnitProvider>
      <div className="min-h-screen flex flex-col bg-slate-100 font-sans text-slate-900 antialiased selection:bg-amber-500 selection:text-slate-950">
        <Header onOpenContact={() => setIsContactOpen(true)} />

        <main id="main-content" className="flex-1">
          <Outlet />
        </main>

        <div className="mx-auto w-full max-w-6xl px-4 py-6"><script async fetchPriority="high" data-cfasync="false" src="https://bauval.org/21/68ad430ce1ece3e482ee652d9ae80f4c"></script><div id="container-68ad430ce1ece3e482ee652d9ae80f4c"></div></div><Footer onOpenContact={() => setIsContactOpen(true)} />

        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          defaultSubject="General Inquiry regarding ZenFit Tools"
        />
      </div>
    </UnitProvider>
  );
};
