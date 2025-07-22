import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
// Use a public path for the image
const exampleImage = "/images/luffy.png";

interface HeroSectionProps {
  animationPhase: 'loading' | 'transitioning' | 'complete';
}

export function HeroSection({ animationPhase }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const scrollToProjects = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center px-4 sm:px-6 md:px-12 lg:px-24 relative bg-black overflow-hidden">
      {/* Enhanced background elements */}
      {!shouldReduceMotion && (
        <>
          {/* Floating geometric shapes */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-6 h-6 border border-white/20 rotate-45"
            animate={{
              y: [0, -20, 0],
              rotate: [45, 405, 45],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-1/2 right-1/4 w-4 h-4 bg-white/10 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
          <motion.div
            className="absolute bottom-1/3 left-1/3 w-8 h-8 border-2 border-white/10 rounded-full"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear"
            }}
          />

          {/* Grid pattern overlay */}
          <div 
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }}
          />
        </>
      )}

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-6 md:space-y-8 order-2 lg:order-1 relative"
            initial={shouldReduceMotion ? {} : { opacity: 0, x: -50 }}
            animate={shouldReduceMotion ? {} : { 
              opacity: animationPhase === 'complete' ? 1 : 0, 
              x: animationPhase === 'complete' ? 0 : -50 
            }}
            transition={shouldReduceMotion ? {} : { duration: 0.8, delay: animationPhase === 'complete' ? 0.2 : 0 }}
          >
            {/* Glowing backdrop for text */}
            {!shouldReduceMotion && (
              <motion.div
                className="absolute -inset-10 bg-gradient-radial from-white/5 via-transparent to-transparent blur-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: animationPhase === 'complete' ? 1 : 0 }}
                transition={{ duration: 1, delay: 1 }}
              />
            )}

            {/* Main Title with enhanced 3D effect */}
            <div className="space-y-2 md:space-y-4 relative z-10">
              {['CASUAL', 'SABEFAT', 'STREET'].map((word, index) => (
                <motion.h1
                  key={word}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold text-white leading-none tracking-tight relative"
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 50, rotateX: -90 }}
                  animate={shouldReduceMotion ? {} : { 
                    opacity: animationPhase === 'complete' ? 1 : 0, 
                    y: animationPhase === 'complete' ? 0 : 50,
                    rotateX: animationPhase === 'complete' ? 0 : -90
                  }}
                  transition={shouldReduceMotion ? {} : { 
                    duration: 0.8, 
                    delay: animationPhase === 'complete' ? 0.3 + (index * 0.2) : 0,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={shouldReduceMotion ? {} : {
                    textShadow: "0 0 20px rgba(255,255,255,0.5)",
                    transition: { duration: 0.2 }
                  }}
                  style={{
                    perspective: '1000px',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                  }}
                >
                  {word}
                  {/* Text depth effect */}
                  <span 
                    className="absolute inset-0 text-gray-600 -z-10"
                    style={{
                      transform: 'translateZ(-5px) translateX(2px) translateY(2px)',
                    }}
                  >
                    {word}
                  </span>
                </motion.h1>
              ))}
            </div>

            {/* Subtitle with floating effect */}
            <motion.p
              className="text-gray-400 text-base sm:text-lg md:text-xl max-w-lg leading-relaxed relative"
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
              animate={shouldReduceMotion ? {} : { 
                opacity: animationPhase === 'complete' ? 1 : 0, 
                y: animationPhase === 'complete' ? 0 : 30 
              }}
              transition={shouldReduceMotion ? {} : { duration: 0.8, delay: animationPhase === 'complete' ? 0.9 : 0 }}
              whileHover={shouldReduceMotion ? {} : {
                y: -2,
                transition: { duration: 0.2 }
              }}
            >
              Creative developer specializing in modern web experiences and digital innovation.
            </motion.p>

            {/* Enhanced CTA Button */}
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
              animate={shouldReduceMotion ? {} : { 
                opacity: animationPhase === 'complete' ? 1 : 0, 
                y: animationPhase === 'complete' ? 0 : 30 
              }}
              transition={shouldReduceMotion ? {} : { duration: 0.8, delay: animationPhase === 'complete' ? 1.1 : 0 }}
            >
              <Button
                onClick={scrollToProjects}
                className="relative bg-transparent border border-white text-white hover:bg-white hover:text-black px-6 py-3 md:px-8 md:py-4 text-base md:text-lg font-medium tracking-widest transition-all duration-300 group w-full sm:w-auto touch-manipulation overflow-hidden"
              >
                {/* Button shine effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                
                <span className="relative flex items-center justify-center">
                  START EXPERIENCE
                  <ArrowRight className="ml-2 md:ml-3 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Enhanced 3D Profile Image */}
          <motion.div
            className="relative flex justify-center lg:justify-end order-1 lg:order-2"
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            animate={shouldReduceMotion ? {} : { opacity: 1 }}
            transition={shouldReduceMotion ? {} : { duration: 0.5, delay: 0.3 }}
          >
            <div className="relative" style={{ perspective: '1200px' }}>
              {/* Enhanced 3D Effect Container */}
              <motion.div
                className="relative transform-gpu"
                initial={shouldReduceMotion ? {} : { 
                  scale: animationPhase === 'transitioning' ? 0.8 : 1,
                  x: animationPhase === 'transitioning' ? -100 : 0,
                  y: animationPhase === 'transitioning' ? 30 : 0,
                  rotateY: animationPhase === 'transitioning' ? -15 : 0
                }}
                animate={shouldReduceMotion ? {} : { 
                  scale: 1, 
                  x: 0, 
                  y: 0,
                  rotateY: 0
                }}
                transition={shouldReduceMotion ? {} : { 
                  duration: 1.2, 
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: animationPhase === 'complete' ? 0 : 0.1
                }}
                whileHover={shouldReduceMotion ? {} : { 
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: -2,
                  transition: { duration: 0.4 }
                }}
                layoutId="hero-image"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Main Image Container */}
                <div className="relative w-48 h-60 sm:w-64 sm:h-80 md:w-72 md:h-96 lg:w-80 lg:h-[400px] xl:w-96 xl:h-[450px] flex items-center justify-center">
                  {/* Glow effect behind image */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-radial from-white/20 via-white/5 to-transparent blur-2xl"
                    animate={shouldReduceMotion ? {} : {
                      scale: [1, 1.1, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={shouldReduceMotion ? {} : {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />

                  <motion.img
                    src={exampleImage}
                    alt="Profile"
                    className="max-w-full max-h-full w-auto h-auto object-contain shadow-2xl relative z-10"
                    style={{
                      filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.4))',
                    }}
                    animate={shouldReduceMotion ? {} : {
                      y: [0, -5, 0],
                    }}
                    transition={shouldReduceMotion ? {} : {
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>

                {/* Enhanced 3D depth shadows */}
                <motion.div 
                  className="absolute inset-0 bg-gray-800/40 -z-20 rounded-lg"
                  style={{
                    transform: 'translateZ(-30px) translateX(15px) translateY(15px)',
                    filter: 'blur(15px)',
                  }}
                  initial={shouldReduceMotion ? {} : { opacity: 0 }}
                  animate={shouldReduceMotion ? {} : { opacity: animationPhase === 'complete' ? 0.6 : 0 }}
                  transition={shouldReduceMotion ? {} : { duration: 0.8, delay: 1.2 }}
                />

                {/* Multiple shadow layers for depth */}
                <motion.div 
                  className="absolute inset-0 bg-gray-700/20 -z-10 rounded-lg"
                  style={{
                    transform: 'translateZ(-15px) translateX(8px) translateY(8px)',
                    filter: 'blur(8px)',
                  }}
                  initial={shouldReduceMotion ? {} : { opacity: 0 }}
                  animate={shouldReduceMotion ? {} : { opacity: animationPhase === 'complete' ? 0.4 : 0 }}
                  transition={shouldReduceMotion ? {} : { duration: 0.8, delay: 1 }}
                />
              </motion.div>

              {/* Enhanced floating elements with 3D positioning */}
              {!shouldReduceMotion && (
                <>
                  {/* Orbiting particles */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-white rounded-full"
                      style={{
                        top: '50%',
                        left: '50%',
                        transformOrigin: `${100 + i * 50}px 0px`,
                      }}
                      animate={{
                        rotate: [0, 360],
                        opacity: [0.3, 0.8, 0.3],
                      }}
                      transition={{
                        duration: 8 + i * 2,
                        repeat: Infinity,
                        ease: "linear",
                        delay: i * 2
                      }}
                    />
                  ))}

                  {/* Floating geometric shapes */}
                  <motion.div
                    className="absolute -top-4 -right-4 w-6 h-6 border-2 border-white rounded-full"
                    animate={{
                      y: [0, -15, 0],
                      rotate: [0, 180, 360],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1.5
                    }}
                  />
                  
                  <motion.div
                    className="absolute -bottom-6 -left-6 w-4 h-4 bg-white/60 rotate-45"
                    animate={{
                      rotate: [45, 405, 45],
                      scale: [1, 1.3, 1],
                      opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                      duration: 7,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2
                    }}
                  />
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}