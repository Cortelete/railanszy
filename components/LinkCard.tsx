import React from 'react';
import { motion } from 'framer-motion';
import { SocialLink } from '../types';
import { ChevronRight } from 'lucide-react';

interface LinkCardProps {
  link: SocialLink;
  onClick: () => void;
  index: number;
}

export const LinkCard: React.FC<LinkCardProps> = ({ link, onClick, index }) => {
  const Icon = link.icon;

  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 + (index * 0.05), duration: 0.4 }}
      whileHover={{ scale: 1.01, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
      whileTap={{ scale: 0.98 }}
      className="group relative w-full mb-2 p-px rounded-xl overflow-hidden bg-white/5 border border-white/10 transition-all duration-300"
    >
      <div className="flex items-center justify-between px-3 py-2.5">
        <div className="flex items-center space-x-3">
          {/* Icon Container - minimal */}
          <div className="p-1.5 rounded-lg text-white/80 group-hover:text-cyan-300 transition-colors duration-300">
            <Icon size={18} strokeWidth={1.5} className="md:w-5 md:h-5" />
          </div>
          
          {/* Text Container */}
          <div className="flex flex-col items-start text-left">
            <span className="text-white/90 font-sans text-sm md:text-base font-medium tracking-wide group-hover:text-white transition-colors">
              {link.label}
            </span>
            {link.subLabel && (
              <span className="text-white/40 text-[10px] md:text-xs font-light tracking-wide group-hover:text-white/60 transition-colors">
                {link.subLabel}
              </span>
            )}
          </div>
        </div>
        
        {/* Chevron - Minimal */}
        <ChevronRight className="text-white/20 group-hover:text-cyan-300/80 group-hover:translate-x-0.5 transition-all duration-300" size={16} strokeWidth={1.5} />
      </div>
    </motion.button>
  );
};