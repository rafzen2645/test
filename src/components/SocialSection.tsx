import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Instagram, Facebook, Mail, ExternalLink } from 'lucide-react';

const socialLinks = [
  {
    name: 'LinkedIn',
    icon: Linkedin,
    url: 'https://www.linkedin.com/in/rafsan-fahim-7ba1b6218/',
    color: 'hover:text-blue-500'
  },
  {
    name: 'GitHub',
    icon: Github,
    url: 'https://github.com/RafsanFahim',
    color: 'hover:text-gray-300'
  },
  {
    name: 'Instagram',
    icon: Instagram,
    url: 'https://www.instagram.com/rafsandotdev/',
    color: 'hover:text-pink-500'
  },
  {
    name: 'Facebook',
    icon: Facebook,
    url: 'https://www.facebook.com/profile.php?id=100050532215242',
    color: 'hover:text-blue-600'
  }
];

export function SocialSection() {
  const shouldReduceMotion = useReducedMotion();

  // Simplified animations for better performance
  const containerVariants = shouldReduceMotion ? {} : {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  };

  const itemVariants = shouldReduceMotion ? {} : {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="social" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24 bg-black">
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Header */}
        <motion.div
          className="mb-12 md:mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4 md:mb-8">
            LET'S CONNECT
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-6 md:mb-8">
            Always open to interesting projects and collaboration opportunities.
          </p>
          <p className="text-gray-500 text-sm md:text-base">
            Available for freelance work and consulting
          </p>
        </motion.div>

        {/* Social Icons - Optimized animations */}
        <motion.div
          className="flex flex-wrap justify-center items-center gap-6 md:gap-8 lg:gap-12 mb-12 md:mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {socialLinks.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col items-center space-y-2 md:space-y-3 p-4 md:p-6 rounded-lg hover:bg-gray-900/30 transition-all duration-300 ${social.color} touch-manipulation`}
              variants={itemVariants}
              whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
            >
              <social.icon className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-gray-400 group-hover:text-white transition-colors duration-300" />
              <span className="text-gray-400 group-hover:text-white text-xs md:text-sm font-medium transition-colors duration-300">
                {social.name}
              </span>
              <ExternalLink className="w-3 h-3 md:w-4 md:h-4 text-gray-600 group-hover:text-gray-400 opacity-0 group-hover:opacity-100 transition-all duration-300" />
            </motion.a>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="space-y-4 md:space-y-6"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-6">
            <motion.a
              href="mailto:rafsanisonfire420@gmail.com"
              className="bg-white text-black hover:bg-gray-200 px-6 py-3 md:px-8 md:py-4 text-base md:text-lg font-medium tracking-widest transition-all duration-300 group touch-manipulation w-full sm:w-auto"
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            >
              START A PROJECT
              <Mail className="inline-block ml-2 w-4 h-4 md:w-5 md:h-5" />
            </motion.a>
            
            <motion.button
              className="bg-transparent border border-white text-white hover:bg-white hover:text-black px-6 py-3 md:px-8 md:py-4 text-base md:text-lg font-medium tracking-widest transition-all duration-300 touch-manipulation w-full sm:w-auto"
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            >
              DOWNLOAD CV
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}