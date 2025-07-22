import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeroAnimation } from './components/HeroAnimation';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SocialSection } from './components/SocialSection';
import { ContactSection } from './components/ContactSection';
import "./styles/globals.css";

export default function App() {
  const [animationPhase, setAnimationPhase] = useState<'loading' | 'transitioning' | 'complete'>('loading');

  useEffect(() => {
    // Add smooth scrolling to the document
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const handleAnimationComplete = () => {
    setAnimationPhase('transitioning');
    // After a short delay, complete the transition
    setTimeout(() => {
      setAnimationPhase('complete');
    }, 800);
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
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