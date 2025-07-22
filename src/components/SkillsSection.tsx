import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Smartphone, Database, Globe, Zap } from 'lucide-react';

const skills = [
  {
    name: 'Frontend Development',
    icon: Code,
    description: 'React, TypeScript, HTML5, CSS3',
    level: 95
  },
  {
    name: 'UI/UX Design',
    icon: Palette,
    description: 'Figma, Adobe Creative Suite',
    level: 88
  },
  {
    name: 'Mobile Development',
    icon: Smartphone,
    description: 'React Native, Progressive Web Apps',
    level: 82
  },
  {
    name: 'Backend Development',
    icon: Database,
    description: 'Node.js, Express, MongoDB',
    level: 78
  },
  {
    name: 'Web Technologies',
    icon: Globe,
    description: 'REST APIs, GraphQL, WebSockets',
    level: 85
  },
  {
    name: 'Performance',
    icon: Zap,
    description: 'Optimization, SEO, Accessibility',
    level: 90
  }
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-12 md:mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4 md:mb-8">
            SKILLS
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl">
            Technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6 md:p-8 group hover:bg-gray-900/70 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="space-y-4">
                {/* Icon */}
                <div className="flex items-center justify-between">
                  <skill.icon className="w-8 h-8 md:w-10 md:h-10 text-white group-hover:text-blue-400 transition-colors duration-300" />
                  <span className="text-gray-400 text-sm font-mono">
                    {skill.level}%
                  </span>
                </div>

                {/* Skill Info */}
                <div>
                  <h3 className="text-white font-bold text-lg md:text-xl mb-2">
                    {skill.name}
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base">
                    {skill.description}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                    viewport={{ once: true }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}