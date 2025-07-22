import React from "react";
import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-6 md:space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
              ABOUT ME
            </h2>

            <div className="space-y-4 md:space-y-6 text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed">
              <p>
                As a creative developer, I turn visionary ideas
                into impactful digital solutions. With a
                dedication to clean, efficient code and
                cutting-edge design, I strive to redefine the
                possibilities of the web.
              </p>
              <p>
                I am an expert in HTML, CSS, and JavaScript,
                with advanced proficiency in React, TypeScript,
                Node.js, and a strong focus on creating seamless
                user experiences and intuitive interface
                designs.
              </p>
              <p>
                When I'm not coding, I'm exploring emerging
                technologies, contributing to open-source
                projects, and engaging with the developer
                community to share knowledge and foster
                innovation.
              </p>
            </div>

            <div className="pt-6 md:pt-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                <div>
                  <h3 className="text-white font-bold text-lg md:text-xl mb-2">
                    DEVELOPMENT
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base">
                    Modern web applications
                  </p>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg md:text-xl mb-2">
                    DESIGN
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base">
                    User-centered interfaces
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="space-y-8 md:space-y-12">
              <div className="grid grid-cols-2 gap-6 md:gap-8">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    1+
                  </div>
                  <div className="text-gray-400 uppercase tracking-wide text-sm md:text-base">
                    Years
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    2+
                  </div>
                  <div className="text-gray-400 uppercase tracking-wide text-sm md:text-base">
                    Projects
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    2+
                  </div>
                  <div className="text-gray-400 uppercase tracking-wide text-sm md:text-base">
                    Clients
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    ∞
                  </div>
                  <div className="text-gray-400 uppercase tracking-wide text-sm md:text-base">
                    Coffee
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}