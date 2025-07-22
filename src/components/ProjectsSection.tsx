import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Code, Users, Award, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const projects = [
  {
    title: 'E-COMMERCE PLATFORM',
    description: 'Modern e-commerce solution with HTML and CSS',
    image: 'images/ecom.jpg',
    year: '2025',
    link: 'https://amiloscents.netlify.app'
  },
  {
    title: 'PORTFOLIO WEBSITE',
    description: 'Creative portfolio with smooth animations',
    image: 'images/port.jpg',
    year: '2025',
    link: 'https://sirajiron.com.bd'
  }
];

const projectStats = [
  {
    icon: Code,
    value: '2+',
    label: 'Projects Completed',
    color: 'text-blue-400'
  },
  {
    icon: Users,
    value: '100%',
    label: 'Client Satisfaction',
    color: 'text-green-400'
  },
  {
    icon: Award,
    value: '2+',
    label: 'Years Experience',
    color: 'text-purple-400'
  },
  {
    icon: Zap,
    value: '24/7',
    label: 'Support Available',
    color: 'text-yellow-400'
  }
];

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = shouldReduceMotion ? {} : {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.6, staggerChildren: 0.2 }
    }
  };

  const itemVariants = shouldReduceMotion ? {} : {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="portfolio" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24 bg-black relative overflow-hidden">
      {/* Background animated elements */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            className="absolute top-20 right-10 w-32 h-32 border border-white/10 rounded-full"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div
            className="absolute bottom-20 left-10 w-24 h-24 border border-white/5 rounded-full"
            animate={{
              rotate: [360, 0],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </>
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-12 md:mb-20"
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={shouldReduceMotion ? {} : { duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4 md:mb-8">
            PORTFOLIO
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl">
            A curated collection of projects that highlight my expertise and innovation.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16 md:mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="group cursor-pointer"
              variants={itemVariants}
              whileHover={shouldReduceMotion ? {} : { 
                y: -10,
                rotateY: 2,
                transition: { duration: 0.3 }
              }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            >
              <div className="space-y-4 relative">
                {/* 3D Card Effect */}
                <motion.div
                  className="relative"
                  style={{ perspective: '1000px' }}
                >
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <div className="relative overflow-hidden rounded-lg transform-gpu">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 sm:h-64 md:h-72 lg:h-80 object-cover transition-all duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                      
                      {/* Enhanced Hover Overlay with 3D effect */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <motion.div 
                          className="bg-white/20 backdrop-blur-sm rounded-full p-3 md:p-4"
                          whileHover={shouldReduceMotion ? {} : {
                            scale: 1.1,
                            rotateX: 10,
                            transition: { duration: 0.2 }
                          }}
                        >
                          <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 text-white" />
                        </motion.div>
                      </div>

                      {/* 3D depth shadow */}
                      <div 
                        className="absolute inset-0 bg-gray-800/20 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"
                        style={{
                          transform: 'translateZ(-10px)',
                          filter: 'blur(4px)',
                        }}
                      />
                    </div>
                  </a>

                  {/* Floating year badge */}
                  <motion.div
                    className="absolute -top-2 -right-2 bg-white text-black px-3 py-1 rounded-full text-xs font-bold"
                    whileHover={shouldReduceMotion ? {} : {
                      scale: 1.1,
                      rotate: 5,
                      transition: { duration: 0.2 }
                    }}
                  >
                    {project.year}
                  </motion.div>
                </motion.div>

                {/* Project Info */}
                <div className="space-y-2">
                  <h3 className="text-white font-bold text-base sm:text-lg md:text-xl tracking-wide">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated Project Statistics - Replacement for "View All Projects" */}
        <motion.div
          className="relative"
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={shouldReduceMotion ? {} : { duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Decorative background */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent rounded-lg" />
          
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 p-6 md:p-8 border border-white/10 rounded-lg backdrop-blur-sm">
            {projectStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center group"
                initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.8 }}
                whileInView={shouldReduceMotion ? {} : { opacity: 1, scale: 1 }}
                transition={shouldReduceMotion ? {} : { 
                  duration: 0.6, 
                  delay: index * 0.1 + 0.3,
                  type: "spring",
                  stiffness: 100 
                }}
                viewport={{ once: true }}
                whileHover={shouldReduceMotion ? {} : {
                  scale: 1.05,
                  y: -5,
                  transition: { duration: 0.2 }
                }}
              >
                {/* Animated icon */}
                <motion.div
                  className={`mx-auto mb-3 p-3 rounded-full bg-white/5 border border-white/10 ${stat.color}`}
                  whileHover={shouldReduceMotion ? {} : {
                    rotate: 360,
                    transition: { duration: 0.6 }
                  }}
                >
                  <stat.icon className="w-6 h-6 md:w-8 md:h-8" />
                </motion.div>

                {/* Animated counter */}
                <motion.div
                  className="text-2xl md:text-3xl font-bold text-white mb-1"
                  initial={shouldReduceMotion ? {} : { scale: 0 }}
                  whileInView={shouldReduceMotion ? {} : { scale: 1 }}
                  transition={shouldReduceMotion ? {} : { 
                    delay: index * 0.1 + 0.5,
                    type: "spring",
                    stiffness: 200 
                  }}
                  viewport={{ once: true }}
                >
                  {stat.value}
                </motion.div>

                <p className="text-gray-400 text-xs md:text-sm font-medium">
                  {stat.label}
                </p>

                {/* Floating particle effect */}
                {!shouldReduceMotion && (
                  <motion.div
                    className="absolute top-0 left-1/2 w-1 h-1 bg-white/30 rounded-full"
                    animate={{
                      y: [0, -20, -40],
                      opacity: [1, 0.5, 0],
                      scale: [1, 0.5, 0],
                    }}
                    transition={{
                      duration: 2,
                      delay: index * 0.5 + 2,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}