"use client";

import React, { useRef, useEffect } from "react";
import { useWorkExperience } from "@/data";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, useAnimation, useInView } from "framer-motion";
import { TbTrendingUp } from "react-icons/tb";
import { FaCheck } from "react-icons/fa";

const Experience = () => {
  const workExperience = useWorkExperience();
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleControls = useAnimation();
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      titleControls.start("visible");
    }
  }, [isInView, titleControls]);

  const getTitle = (en: string, ar: string) => {
    return language === "en" ? en : ar;
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="w-full py-32 relative overflow-hidden bg-global-color rounded-3xl"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#3562f4]/5 via-transparent to-[#9435f4]/5" />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full opacity-20"
            style={{
              backgroundColor:
                i % 3 === 0 ? "#3562f4" : i % 3 === 1 ? "#9435f4" : "#67C6E3",
              top: `${20 + i * 20}%`,
              left: `${20 + i * 15}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-20 text-center">
          <motion.div
            className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-xl border-2 border-[#3562f4]/20 rounded-full px-8 py-3 mb-8 shadow-lg"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: "easeOut" },
              },
            }}
            initial="hidden"
            animate={titleControls}
          >
            <TbTrendingUp className="text-[#3562f4] text-xl" />
            <span className="text-transparent bg-gradient-to-r from-[#3562f4] to-[#9435f4] bg-clip-text font-bold text-lg">
              {getTitle("Professional Journey", "الرحلة المهنية")}
            </span>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-7xl font-black mb-6 relative inline-block"
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: "easeOut", delay: 0.2 },
              },
            }}
            initial="hidden"
            animate={titleControls}
          >
            <span className="text-transparent bg-gradient-to-r from-[#3562f4] via-[#9435f4] to-[#67C6E3] bg-clip-text">
              {getTitle("Experience", "خبرتى")}
            </span>
            <span className="text-[#1B1B1F]"> </span>
            <span className="text-[#1B1B1F]">
              {getTitle("& Growth", "والنمو")}
            </span>

            {/* SIMPLIFIED underline - REMOVED COMPLEX BACKGROUND POSITION ANIMATION */}
            <motion.div
              className="absolute -bottom-4 left-1/2 h-2 rounded-full bg-gradient-to-r from-[#3562f4] via-[#9435f4] to-[#67C6E3]"
              style={{
                width: "60%",
                transform: "translateX(-50%)",
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </motion.h1>

          <motion.p
            className="mt-8 max-w-3xl mx-auto text-xl text-[#1B1B1F]/70 leading-relaxed"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, delay: 0.4, ease: "easeOut" },
              },
            }}
            initial="hidden"
            animate={titleControls}
          >
            {language === "en"
              ? "A journey of continuous learning, innovation, and delivering exceptional results across diverse projects and industries."
              : "رحلة من التعلم المستمر والابتكار وتحقيق نتائج استثنائية عبر مشاريع وصناعات متنوعة."}
          </motion.p>
        </div>

        {/* OPTIMIZED Experience Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-4 grid-cols-1 gap-8">
          {workExperience.map((card, index) => (
            <motion.div
              key={card.id}
              className="group relative"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: "easeOut",
              }}
            >
              <motion.div
                className="relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl border border-white/40 shadow-xl transition-all duration-500 group-hover:shadow-2xl h-full"
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(53, 98, 244, 0.25)",
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {/* SIMPLIFIED Background Elements - REMOVED HEAVY ANIMATIONS */}
                <div className="absolute inset-0 overflow-hidden">
                  {/* Simple gradient overlay */}
                  <motion.div className="absolute inset-0 bg-gradient-to-br from-[#3562f4]/10 via-[#9435f4]/5 to-[#67C6E3]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* SIMPLIFIED corner accent - REMOVED COMPLEX ANIMATION */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 opacity-10"
                    style={{
                      background: `radial-gradient(circle, #3562f4 0%, transparent 70%)`,
                    }}
                  />
                </div>

                <div className="relative z-10 p-8 h-full flex flex-col">
                  {/* SIMPLIFIED Image Section */}
                  <div className="flex justify-center mb-6">
                    <motion.div
                      className="relative"
                      whileHover={{ scale: 1.05 }}
                      transition={{
                        duration: 0.3,
                        type: "spring",
                        stiffness: 300,
                      }}
                    >
                      {/* SIMPLIFIED glow effect */}
                      <motion.div
                        className="absolute -inset-4 rounded-2xl filter blur-xl opacity-0 group-hover:opacity-20"
                        style={{ backgroundColor: "#3562f4" }}
                        transition={{ duration: 0.4 }}
                      />

                      <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                        <Image
                          src={card.thumbnail}
                          alt={card.title}
                          layout="fill"
                          objectFit="cover"
                          className="transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>

                      {/* Success badge */}
                      <motion.div
                        className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-[#3562f4] to-[#9435f4] rounded-full flex items-center justify-center"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                      >
                        <FaCheck className="text-white text-xs" />
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Enhanced Content */}
                  <div className="flex-1 text-center">
                    <motion.h3
                      className="text-xl font-black text-[#1B1B1F] mb-4 leading-tight"
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      {card.title}
                    </motion.h3>

                    <motion.p
                      className="text-[#1B1B1F]/70 leading-relaxed mb-6 flex-1"
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2, delay: 0.05 }}
                    >
                      {card.desc}
                    </motion.p>
                  </div>
                </div>

                <motion.div
                  className="absolute inset-0 rounded-3xl pointer-events-none border border-transparent"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #3562f420, transparent)",
                  }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
