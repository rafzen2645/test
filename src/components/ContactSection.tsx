import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send, MapPin, Phone, Mail as MailIcon, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";
import emailjs from "emailjs-com";

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_cn6g0xl",
        "template_7cjhn8s",
        e.target as HTMLFormElement,
        "4rUpl-kE0gJtz569Z",
      )
      .then(
        (result) => {
          console.log("Email sent successfully:", result.text);
          toast.success("Message sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          console.log("Error sending email:", error.text);
          toast.error(
            "Failed to send message. Please try again.",
          );
        },
      );
  };

  const contactInfo = [
    {
      icon: MailIcon,
      title: "EMAIL",
      value: "rafsanisonfire420@gmail.com",
      href: "mailto:rafsanisonfire420@gmail.com",
      color: "text-red-400"
    },
    {
      icon: Phone,
      title: "PHONE",
      value: "+880 1687847722",
      href: "tel:+8801687847722",
      color: "text-green-400"
    },
    {
      icon: MapPin,
      title: "LOCATION",
      value: "Dhanmondi 7/A, Dhaka, Bangladesh",
      href: null,
      color: "text-blue-400"
    },
    {
      icon: Clock,
      title: "RESPONSE TIME",
      value: "Within 24 hours",
      href: null,
      color: "text-purple-400"
    }
  ];

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24 bg-black relative overflow-hidden"
    >
      {/* Background 3D elements */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            className="absolute top-1/4 right-1/4 w-40 h-40 border border-white/5 rounded-full"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div
            className="absolute bottom-1/3 left-1/4 w-20 h-20 bg-white/5 rounded-full blur-xl"
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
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
            CONTACT
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl">
            Have a project in mind? Let's discuss how we can work together to bring your vision to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Content - Contact Info */}
          <motion.div
            className="space-y-6 md:space-y-8"
            initial={shouldReduceMotion ? {} : { opacity: 0, x: -50 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, x: 0 }}
            transition={shouldReduceMotion ? {} : { duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Contact Information Cards */}
            <div className="space-y-4 md:space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  className="group p-4 md:p-6 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
                  whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                  transition={shouldReduceMotion ? {} : { duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={shouldReduceMotion ? {} : {
                    scale: 1.02,
                    y: -2,
                    transition: { duration: 0.2 }
                  }}
                  style={{ perspective: '1000px' }}
                >
                  <div className="flex items-start space-x-4">
                    {/* Animated Icon */}
                    <motion.div
                      className={`flex-shrink-0 p-3 rounded-full bg-white/5 border border-white/10 ${info.color}`}
                      whileHover={shouldReduceMotion ? {} : {
                        rotateY: 180,
                        transition: { duration: 0.6 }
                      }}
                    >
                      <info.icon className="w-5 h-5 md:w-6 md:h-6" />
                    </motion.div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-bold text-lg md:text-xl mb-2">
                        {info.title}
                      </h3>
                      {info.href ? (
                        <a 
                          href={info.href}
                          className={`${info.color} hover:text-white transition-colors duration-300 text-sm md:text-base break-words`}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-400 text-sm md:text-base">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Contact Form (Now aligned properly) */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, x: 50 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, x: 0 }}
            transition={shouldReduceMotion ? {} : { duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* 3D Form Container */}
            <motion.div
              className="relative p-6 md:p-8 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm"
              style={{ perspective: '1000px' }}
              whileHover={shouldReduceMotion ? {} : {
                rotateY: 1,
                rotateX: -1,
                transition: { duration: 0.3 }
              }}
            >
              {/* Form shadow for 3D effect */}
              <div 
                className="absolute inset-0 bg-gray-800/20 rounded-lg -z-10 translate-x-2 translate-y-2"
                style={{
                  transform: 'translateZ(-10px)',
                  filter: 'blur(8px)',
                }}
              />

              <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8 relative z-10">
                <motion.div
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
                  whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                  transition={shouldReduceMotion ? {} : { duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <Input
                    type="text"
                    name="name"
                    placeholder="YOUR NAME"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-transparent border-0 border-b border-gray-600 text-white placeholder:text-gray-500 focus:border-white focus:ring-0 rounded-none px-0 py-3 md:py-4 text-base md:text-lg touch-manipulation hover:border-gray-400 transition-colors duration-300"
                  />
                </motion.div>

                <motion.div
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
                  whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                  transition={shouldReduceMotion ? {} : { duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <Input
                    type="email"
                    name="email"
                    placeholder="YOUR EMAIL"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-transparent border-0 border-b border-gray-600 text-white placeholder:text-gray-500 focus:border-white focus:ring-0 rounded-none px-0 py-3 md:py-4 text-base md:text-lg touch-manipulation hover:border-gray-400 transition-colors duration-300"
                  />
                </motion.div>

                <motion.div
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
                  whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                  transition={shouldReduceMotion ? {} : { duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <Textarea
                    name="message"
                    placeholder="YOUR MESSAGE"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="bg-transparent border-0 border-b border-gray-600 text-white placeholder:text-gray-500 focus:border-white focus:ring-0 resize-none rounded-none px-0 py-3 md:py-4 text-base md:text-lg touch-manipulation min-h-[120px] hover:border-gray-400 transition-colors duration-300"
                  />
                </motion.div>

                {/* Enhanced Submit Button */}
                <motion.div
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
                  whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                  transition={shouldReduceMotion ? {} : { duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="pt-4"
                >
                  <Button
                    type="submit"
                    className="relative bg-transparent border border-white text-white hover:bg-white hover:text-black px-6 py-3 md:px-8 md:py-4 text-base md:text-lg font-medium tracking-widest transition-all duration-300 group w-full touch-manipulation overflow-hidden"
                  >
                    {/* Button background effect */}
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    
                    <span className="relative flex items-center justify-center">
                      SEND MESSAGE
                      <Send className="ml-2 md:ml-3 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </span>
                  </Button>
                </motion.div>
              </form>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="mt-16 sm:mt-24 md:mt-32 pt-8 md:pt-12 border-t border-gray-800 text-center"
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1 }}
          transition={shouldReduceMotion ? {} : { duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-gray-500 space-y-2 text-sm md:text-base">
            <p>© 2025 RAFSAN. All rights reserved.</p>
            <p>
              Built with React, TypeScript, creativity AND Love.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}