"use client";

import React, { useRef, useEffect } from "react";
import { FaRegLightbulb, FaCode, FaRocket, FaArrowDown } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, useAnimation, useInView } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";

const Approach = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleControls = useAnimation();
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      titleControls.start("visible");
    }
  }, [isInView, titleControls]);

  const steps = [
    {
      number: "01",
      title:
        language === "en" ? "Planning & Strategy" : "التخطيط والاستراتيجية",
      description:
        language === "en"
          ? "We collaborate to map out your project's goals, target audience, and key functionalities. Strategic planning ensures optimal results and seamless execution."
          : "نتعاون لوضع أهداف مشروعك والجمهور المستهدف والوظائف الرئيسية. التخطيط الاستراتيجي يضمن النتائج المثلى والتنفيذ السلس.",
      icon: <FaRegLightbulb />,
      color: "#3562f4",
      gradient: "from-[#3562f4] to-[#5d7eff]",
    },
    {
      number: "02",
      title:
        language === "en" ? "Development & Progress" : "التطوير وتتبع التقدم",
      description:
        language === "en"
          ? "With a solid plan in place, we dive into development. From initial prototypes to polished solutions, we keep you updated every step of the way."
          : "مع وجود خطة قوية، نبدأ في التطوير. من النماذج الأولية إلى الحلول المصقولة، نبقيك على اطلاع في كل خطوة.",
      icon: <FaCode />,
      color: "#9435f4",
      gradient: "from-[#9435f4] to-[#a855f7]",
    },
    {
      number: "03",
      title: language === "en" ? "Launch & Optimization" : "الإطلاق والتحسين",
      description:
        language === "en"
          ? "The magic happens here! We deploy your solution, ensure everything works perfectly, and provide ongoing optimization for peak performance."
          : "هنا يحدث السحر! ننشر حلولك، ونتأكد من أن كل شيء يعمل بشكل مثالي، ونقدم التحسين المستمر للأداء الأمثل.",
      icon: <FaRocket />,
      color: "#67C6E3",
      gradient: "from-[#67C6E3] to-[#7dd3fc]",
    },
  ];

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="w-full py-32 relative overflow-hidden bg-global-color rounded-3xl"
    >
      {/* SIMPLIFIED Background - REMOVED COMPLEX MESH ANIMATION */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#9435f4]/5 via-transparent to-[#67C6E3]/5" />

        {/* SIMPLIFIED background gradient - REMOVED SCALE AND ROTATE ANIMATIONS */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            background: `
              radial-gradient(circle at 10% 20%, #9435f4 0%, transparent 25%),
              radial-gradient(circle at 90% 80%, #67C6E3 0%, transparent 25%),
              radial-gradient(circle at 50% 50%, #3562f4 0%, transparent 25%)
            `,
          }}
        />
      </div>

      {/* SIMPLIFIED Floating particles - REDUCED FROM 25 TO 6 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full opacity-20"
            style={{
              backgroundColor:
                i % 3 === 0 ? "#3562f4" : i % 3 === 1 ? "#9435f4" : "#67C6E3",
              top: `${20 + i * 15}%`,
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
            className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-xl border-2 border-[#9435f4]/20 rounded-full px-8 py-3 mb-8 shadow-lg"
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
            <HiSparkles className="text-[#9435f4] text-xl" />
            <span className="text-transparent bg-gradient-to-r from-[#9435f4] to-[#67C6E3] bg-clip-text font-bold text-lg">
              {language === "en" ? "Our Process" : "عمليتنا"}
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
            <span className="text-transparent bg-gradient-to-r from-[#9435f4] via-[#67C6E3] to-[#3562f4] bg-clip-text">
              {language === "en" ? "My" : "نهجي"}
            </span>
            <span className="text-[#1B1B1F]"> </span>
            <span className="text-[#1B1B1F]">
              {language === "en" ? "Approach" : "في العمل"}
            </span>

            <motion.div
              className="absolute -bottom-4 left-1/2 h-2 rounded-full"
              style={{
                background: "linear-gradient(90deg, #9435f4, #67C6E3, #3562f4)",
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
              ? "A proven methodology that ensures exceptional results through strategic planning, agile development, and continuous optimization."
              : "منهجية مُثبتة تضمن نتائج استثنائية من خلال التخطيط الاستراتيجي والتطوير المرن والتحسين المستمر."}
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Connection Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#3562f4] via-[#9435f4] to-[#67C6E3] hidden md:block"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative flex flex-col md:flex-row items-center mb-16 last:mb-0"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.3,
                ease: "easeOut",
              }}
            >
              {/* SIMPLIFIED Step Number & Icon */}
              <div className="relative z-20 flex items-center justify-center mb-8 md:mb-0">
                <motion.div
                  className="w-24 h-24 rounded-full flex items-center justify-center relative"
                  style={{
                    background: `linear-gradient(135deg, ${step.color}, ${step.color}dd)`,
                  }}
                  whileHover={{
                    scale: 1.1,
                    boxShadow: `0 15px 35px ${step.color}40`,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* SIMPLIFIED glow effect - REMOVED COMPLEX ANIMATION */}
                  <motion.div
                    className="absolute inset-0 rounded-full filter blur-xl opacity-20"
                    style={{ backgroundColor: step.color }}
                  />

                  {/* SIMPLIFIED Icon - REMOVED ROTATION ANIMATION */}
                  <div className="relative z-10 text-white text-3xl">
                    {step.icon}
                  </div>

                  {/* Step Number */}
                  <motion.div
                    className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg border-2"
                    style={{ borderColor: step.color }}
                    whileHover={{ scale: 1.2 }}
                  >
                    <span
                      className="text-xs font-black"
                      style={{ color: step.color }}
                    >
                      {step.number}
                    </span>
                  </motion.div>
                </motion.div>
              </div>

              {/* Content Card */}
              <motion.div
                className={`w-full md:w-5/12 ${
                  index % 2 === 0 ? "md:ml-16" : "md:mr-16 md:order-first"
                }`}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white/80 backdrop-blur-xl border border-white/40 rounded-3xl p-8 shadow-xl relative overflow-hidden group">
                  {/* SIMPLIFIED Background Effects */}
                  <div className="absolute inset-0">
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                    />

                    {/* SIMPLIFIED Corner accent - REMOVED SCALE AND OPACITY ANIMATION */}
                    <div
                      className="absolute top-0 right-0 w-32 h-32 opacity-20"
                      style={{
                        background: `radial-gradient(circle, ${step.color} 0%, transparent 70%)`,
                      }}
                    />
                  </div>

                  <div className="relative z-10">
                    <motion.h3
                      className="text-2xl font-black text-[#1B1B1F] mb-4"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {step.title}
                    </motion.h3>

                    <motion.p
                      className="text-[#1B1B1F]/70 leading-relaxed mb-6"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2, delay: 0.05 }}
                    >
                      {step.description}
                    </motion.p>

                    {/* Progress indicator */}
                    <motion.div
                      className="w-full h-2 bg-gray-200 rounded-full overflow-hidden"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1, delay: index * 0.3 + 0.5 }}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${step.color}, ${step.color}dd)`,
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.5, delay: index * 0.3 + 0.8 }}
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* SIMPLIFIED Connection Arrow - REMOVED COMPLEX ANIMATION */}
              {index < steps.length - 1 && (
                <motion.div
                  className="absolute top-32 left-1/2 transform -translate-x-1/2 md:block hidden"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                >
                  <FaArrowDown
                    className="text-2xl"
                    style={{ color: steps[index + 1]?.color }}
                  />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Approach;
