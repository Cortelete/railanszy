import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LogoCoin } from './components/LogoCoin';
import { LinkCard } from './components/LinkCard';
import { WhoAmIModal, WhatsAppModal, EmailModal, DeveloperModal } from './components/Modals';
import { LINKS, VERSES, CLIENT_INFO, DEV_INFO } from './constants';
import { LinkType } from './types';

function App() {
  const [activeVerseIndex, setActiveVerseIndex] = useState(0);
  const [activeModal, setActiveModal] = useState<LinkType | 'DEV' | null>(null);

  // Rotate verses every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveVerseIndex((prev) => (prev + 1) % VERSES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLinkClick = (link: typeof LINKS[0]) => {
    if (link.type === LinkType.EXTERNAL && link.url) {
      window.open(link.url, '_blank');
    } else {
      setActiveModal(link.type);
    }
  };

  const closeModal = () => setActiveModal(null);

  return (
    // Main Background with animated gradient - Flex Center for vertical alignment
    <div className="h-screen w-full bg-gradient-to-br from-cyan-950 via-emerald-900 to-black animate-gradient-slow text-white flex flex-col items-center justify-center relative overflow-hidden font-sans selection:bg-cyan-500/30">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-cyan-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-emerald-900/10 rounded-full blur-[120px]" />
      </div>

      <main className="w-full max-w-md px-4 z-10 flex flex-col items-center justify-center max-h-screen">
        
        {/* Main Glass Card - Compact & Elegant */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full glass-card rounded-[2rem] p-5 md:p-8 flex flex-col items-center shadow-2xl border border-white/5 relative backdrop-blur-xl bg-black/20"
        >
          {/* Top light accent */}
          <div className="absolute top-0 w-1/3 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          {/* Profile Section */}
          <div className="flex flex-col items-center mb-4 w-full text-center relative z-10">
            <div className="mb-3 transform hover:scale-105 transition-transform duration-500">
              <LogoCoin onClick={() => setActiveModal(LinkType.MODAL_WHO)} />
            </div>
            
            {/* Name with Animated Gradient */}
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-2xl md:text-3xl font-serif font-medium tracking-wide drop-shadow-sm bg-gradient-to-r from-white via-cyan-200 to-white bg-[length:200%_auto] animate-gradient-slow bg-clip-text text-transparent"
            >
              {CLIENT_INFO.name}
            </motion.h1>

            {/* Details */}
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.2 }}
               className="mt-2 flex items-center justify-center space-x-2"
            >
               <div className="h-px w-8 bg-gradient-to-r from-transparent to-white/20"></div>
               <p className="text-white/60 text-[10px] md:text-xs tracking-[0.2em] uppercase font-light">
                {CLIENT_INFO.details}
               </p>
               <div className="h-px w-8 bg-gradient-to-l from-transparent to-white/20"></div>
            </motion.div>

            {/* Rotating Verses - Compact */}
            <div className="h-10 flex items-center justify-center mt-3 w-full px-4 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeVerseIndex}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <p className="text-white/80 font-serif italic text-xs leading-tight">
                    "{VERSES[activeVerseIndex].text}"
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Links Section - Compact Spacing */}
          <div className="w-full space-y-2 relative z-10">
            {LINKS.map((link, index) => (
              <LinkCard 
                key={link.id} 
                link={link} 
                index={index} 
                onClick={() => handleLinkClick(link)} 
              />
            ))}
          </div>

        </motion.div>
        
        {/* Footer - Minimal & Integrated */}
        <div className="mt-4 z-10">
            <button
            onClick={() => setActiveModal('DEV')}
            className="text-[10px] text-white/30 hover:text-cyan-400 transition-colors uppercase tracking-widest font-sans"
            >
            InteligenciArte.IA ✨
            </button>
        </div>

      </main>

      {/* Modals */}
      <WhoAmIModal isOpen={activeModal === LinkType.MODAL_WHO} onClose={closeModal} />
      <WhatsAppModal isOpen={activeModal === LinkType.MODAL_WHATSAPP} onClose={closeModal} />
      <EmailModal isOpen={activeModal === LinkType.MODAL_EMAIL} onClose={closeModal} />
      <DeveloperModal isOpen={activeModal === 'DEV'} onClose={closeModal} />

    </div>
  );
}

export default App;