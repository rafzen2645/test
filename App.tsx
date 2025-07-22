import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { HeroAnimation } from './components/HeroAnimation';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SocialSection } from './components/SocialSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const [animationPhase, setAnimationPhase] = useState<'loading' | 'transitioning' | 'complete'>('loading');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Optimize scrolling performance
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add performance optimizations
    document.documentElement.style.overflow = 'auto';
    document.body.style.overflow = 'auto';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const handleAnimationComplete = () => {
    setAnimationPhase('transitioning');
    // Reduced delay for faster transition
    setTimeout(() => {
      setAnimationPhase('complete');
    }, 400);
  };

  return (
    <div className="min-h-screen bg-black relative overflow-x-hidden">
      <AnimatePresence mode="wait">
        {animationPhase === 'loading' && (
          <HeroAnimation key="hero-animation" onAnimationComplete={handleAnimationComplete} />
        )}
      </AnimatePresence>

      {animationPhase !== 'loading' && (
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          animate={shouldReduceMotion ? {} : { opacity: 1 }}
          transition={shouldReduceMotion ? {} : { duration: 0.3 }}
          className="relative z-10"
        >
          <Navbar />
          <HeroSection animationPhase={animationPhase} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <SocialSection />
          <ContactSection />
        </motion.div>
      )}
    </div>
  );
}