import React, { useState, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';

interface LogoCoinProps {
    onClick?: () => void;
}

export const LogoCoin: React.FC<LogoCoinProps> = ({ onClick }) => {
  const [rotationY, setRotationY] = useState(0);
  const controls = useAnimation();
  const clickCount = useRef(0);

  const handleSpin = () => {
    // Trigger external click handler (Open "Who Am I" modal)
    if (onClick) onClick();

    clickCount.current += 1;

    // Calculate rotation:
    // We want to add at least 360 (one full spin)
    // Plus extra spins based on intensity (clickCount)
    // Always ensuring it's a multiple of 360 so it lands Front-facing.
    const baseSpin = 360;
    const intensity = clickCount.current * 2; // more clicks = more spins
    const totalAddedRotation = baseSpin + (360 * intensity);
    
    const newRotation = rotationY + totalAddedRotation;
    
    setRotationY(newRotation);

    controls.start({
      rotateY: newRotation,
      transition: { 
        duration: 2 + (clickCount.current * 0.5), // Spin lasts longer with more energy
        type: "spring", 
        stiffness: 45, 
        damping: 15 + (clickCount.current * 2) // Smoothly stop
      }
    });

    // Reset interaction counter after a delay to normalize speed for future clicks
    setTimeout(() => {
        clickCount.current = 0;
    }, 5000);
  };

  return (
    <div className="perspective-1000 w-24 h-24 md:w-28 md:h-28 cursor-pointer z-20" onClick={handleSpin}>
      <motion.div
        animate={controls}
        initial={{ rotateY: 0 }}
        className="relative w-full h-full preserve-3d shadow-2xl rounded-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front of coin */}
        <div className="absolute w-full h-full rounded-full overflow-hidden border border-white/40 backface-hidden shadow-[0_0_15px_rgba(255,255,255,0.2)] bg-gradient-to-br from-cyan-950 to-black">
           {/* Explicit /logo.png path */}
           <img 
             src="/logo.png" 
             alt="Logo Rainlanszy" 
             className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/20 pointer-events-none rounded-full" />
        </div>
        
        {/* Back of coin (Visible during spin) */}
        <div 
            className="absolute w-full h-full rounded-full bg-gradient-to-bl from-cyan-950 to-black border border-white/40 flex items-center justify-center backface-hidden shadow-xl overflow-hidden"
            style={{ transform: 'rotateY(180deg)' }}
        >
            {/* Same logo on the back, slightly dimmed */}
            <img 
             src="/logo.png" 
             alt="Logo Rainlanszy Back" 
             className="w-full h-full object-cover opacity-90 scale-x-[-1]" // Mirrored for natural 3D feel
           />
           <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/10 pointer-events-none rounded-full" />
        </div>
      </motion.div>
    </div>
  );
};