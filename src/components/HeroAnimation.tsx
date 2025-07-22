import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
const exampleImagePath = '/images/luffy.png';  // Direct path to the image in the public/images folder

interface HeroAnimationProps {
  onAnimationComplete: () => void;
}

export function HeroAnimation({ onAnimationComplete }: HeroAnimationProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Slightly longer for smoother experience
    const timer = setTimeout(() => {
      onAnimationComplete();
    }, shouldReduceMotion ? 500 : 1800);

    return () => clearTimeout(timer);
  }, [onAnimationComplete, shouldReduceMotion]);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black"
      exit={shouldReduceMotion ? { opacity: 0 } : {
        opacity: 0,
        transition: { 
          duration: 1.2, 
          ease: [0.25, 0.1, 0.25, 1] // Custom bezier curve for smoothness
        }
      }}
    >
      {/* Enhanced smooth image animation with glow effect */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center px-4"
        initial={shouldReduceMotion ? {} : { 
          scale: 0.8, 
          opacity: 0,
          filter: "brightness(0.7) blur(2px)"
        }}
        animate={shouldReduceMotion ? {} : { 
          scale: 1, 
          opacity: 1,
          filter: "brightness(1) blur(0px)",
          transition: {
            duration: 0.8,
            ease: [0.25, 0.1, 0.25, 1]
          }
        }}
        exit={shouldReduceMotion ? { opacity: 0 } : {
          x: "22vw",
          y: "-6vh",
          scale: 0.75,
          filter: "brightness(1.1)",
          transition: { 
            duration: 1.2, 
            ease: [0.25, 0.1, 0.25, 1] // Smooth custom easing
          }
        }}
        layoutId="hero-image"
      >
        {/* Glowing backdrop */}
        <motion.div
          className="absolute inset-0 bg-gradient-radial from-white/10 via-transparent to-transparent blur-3xl"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: [0, 0.3, 0.1],
            scale: [0.5, 1.2, 1],
            transition: {
              duration: 2,
              ease: "easeInOut",
              times: [0, 0.5, 1]
            }
          }}
          exit={{ opacity: 0 }}
        />
        
        {/* Main image with enhanced effects */}
        <motion.img
          src={exampleImagePath}
          alt="Profile"
          className="max-w-64 max-h-80 sm:max-w-sm sm:max-h-96 w-auto h-auto object-contain relative z-10"
          style={{ 
            imageRendering: 'crisp-edges',
            filter: 'drop-shadow(0 0 30px rgba(255,255,255,0.1))'
          }}
          initial={shouldReduceMotion ? {} : {
            y: 20,
            filter: "drop-shadow(0 0 30px rgba(255,255,255,0.1))"
          }}
          animate={shouldReduceMotion ? {} : {
            y: [20, -5, 0],
            filter: [
              "drop-shadow(0 0 30px rgba(255,255,255,0.1))",
              "drop-shadow(0 0 40px rgba(255,255,255,0.2))",
              "drop-shadow(0 0 30px rgba(255,255,255,0.1))"
            ],
            transition: {
              duration: 3,
              ease: "easeInOut",
              times: [0, 0.5, 1]
            }
          }}
        />
      </motion.div>

      {/* Animated particles for extra effect */}
      {!shouldReduceMotion && (
        <>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-30"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + i * 8}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 0.6, 0],
                scale: [0, 1, 0],
                y: [0, -50, -100],
                transition: {
                  duration: 3,
                  delay: i * 0.2,
                  repeat: Infinity,
                  ease: "easeOut"
                }
              }}
            />
          ))}
        </>
      )}
    </motion.div>
  );
}