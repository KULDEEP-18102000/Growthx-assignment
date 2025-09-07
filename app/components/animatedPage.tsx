'use client'
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ElevateAnimation = () => {
  const [animationKey, setAnimationKey] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  // Function to restart animation
  const restartAnimation = () => {
    setIsComplete(false);
    setAnimationKey(prev => prev + 1);
  };

  // Auto-start animation on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsComplete(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, [animationKey]);

  const DiamondShape = ({ className = "", animate = true, delay = 0, fillAnimation = false }) => (
    <motion.div
      className={`relative ${className}`}
      initial={fillAnimation ? { opacity: 1 } : { x: -200, scale: 0.3, opacity: 0 }}
      animate={animate ? (fillAnimation ? { opacity: 1 } : { x: 0, scale: 1, opacity: 1 }) : {}}
      transition={{ 
        duration: fillAnimation ? 1.5 : 1.2, 
        delay,
        ease: "easeOut",
        opacity: { duration: 0.8 }
      }}
    >
      <svg 
        viewBox="0 0 100 100" 
        className="w-16 h-16"
        style={{ filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.3))' }}
      >
        <motion.path
          d="M50 10 C60 30, 70 40, 90 50 C70 60, 60 70, 50 90 C40 70, 30 60, 10 50 C30 40, 40 30, 50 10 Z"
          fill={fillAnimation ? "none" : "white"}
          stroke={fillAnimation ? "white" : "none"}
          strokeWidth={fillAnimation ? "2" : "0"}
          initial={fillAnimation ? { 
            fill: "none",
            pathLength: 0,
            opacity: 0.3
          } : {}}
          animate={fillAnimation && animate ? { 
            fill: "white",
            pathLength: 1,
            opacity: 1
          } : {}}
          transition={fillAnimation ? { 
            fill: { delay: delay + 0.5, duration: 1 },
            pathLength: { delay: delay, duration: 1 },
            opacity: { delay: delay, duration: 0.5 }
          } : {}}
        />
      </svg>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      <div className="text-center">
        <motion.div
          key={animationKey}
          className="flex flex-col items-center mb-8"
          initial={{ y: 0 }}
          animate={isComplete ? { y: -20 } : { y: 0 }}
          transition={{ delay: 2.5, duration: 0.8, ease: "easeOut" }}
        >
          {/* Top Diamond - slides in from left */}
          <DiamondShape 
            className="mb-2"
            animate={true}
            delay={0.2}
            fillAnimation={false}
          />
          
          {/* Bottom Diamond - fills with color */}
          <DiamondShape 
            className=""
            animate={true}
            delay={1.0}
            fillAnimation={true}
          />
        </motion.div>

        {/* ELEVATE Text - comes from bottom */}
        <motion.div
          key={`text-${animationKey}`}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <motion.h1 
            className="text-6xl font-bold text-white tracking-widest"
            style={{ 
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '0.2em'
            }}
            initial={{ letterSpacing: '0.1em' }}
            animate={{ letterSpacing: '0.2em' }}
            transition={{ delay: 2.5, duration: 0.5 }}
          >
            ELEVATE
          </motion.h1>
        </motion.div>

        {/* Restart Button */}

        {/* Subtle background animation */}
        <motion.div
          className="absolute inset-0 opacity-10"
          initial={{ backgroundPosition: '0% 0%' }}
          animate={{ backgroundPosition: '100% 100%' }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
          style={{
            background: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            backgroundSize: '200% 200%'
          }}
        />
      </div>

      {/* CSS Animation Trigger Class for re-triggering */}
      <style jsx>{`
        .restart-animation {
          animation: restartTrigger 0.1s ease-in-out;
        }
        
        @keyframes restartTrigger {
          0% { transform: scale(1); }
          50% { transform: scale(1.02); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default ElevateAnimation;