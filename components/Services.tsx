"use client";

import React, { useRef, useEffect, memo } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  FaBrain,
  FaLaptopCode,
  FaMobileAlt,
  FaGamepad,
  FaRocket,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import { HiBolt } from "react-icons/hi2";

const ServiceCard = memo<{
  service: any;
  index: number;
}>(({ service, index }) => {
  return (
    <motion.div
      className="group relative h-full"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: "easeOut",
      }}
    >
      <motion.div
        className="relative overflow-hidden rounded-2xl bg-white/90 backdrop-blur-sm border border-white/50 shadow-lg h-full p-6"
        whileHover={{
          y: -8,
          boxShadow: "0 20px 40px -12px rgba(53, 98, 244, 0.2)",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
        />

        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <motion.div
              className={`w-16 h-16 rounded-xl flex items-center justify-center bg-gradient-to-br ${service.gradient}`}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-white text-2xl">{service.icon}</div>
            </motion.div>
          </div>

          <h3 className="text-xl font-bold text-center mb-4 text-[#1B1B1F]">
            {service.title}
          </h3>

          <p className="text-[#1B1B1F]/70 leading-relaxed mb-6 text-center text-sm">
            {service.description}
          </p>

          <div className="space-y-2 mb-6">
            {service.features.map((feature: string, featureIndex: number) => (
              <div key={featureIndex} className="flex items-center gap-2">
                <FaCheckCircle className="text-[#3562f4] text-sm flex-shrink-0" />
                <span className="text-[#1B1B1F]/80 text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});

ServiceCard.displayName = "ServiceCard";

const Services = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleControls = useAnimation();
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      titleControls.start("visible");
    }
  }, [isInView, titleControls]);

  const services = [
    {
      id: 1,
      title:
        language === "en"
          ? "AI & Machine Learning"
          : "الذكاء الاصطناعي والتعلم الآلي",
      description:
        language === "en"
          ? "Revolutionary AI solutions including neural networks, computer vision, and natural language processing."
          : "حلول ذكاء اصطناعي ثورية تشمل الشبكات العصبية ورؤية الكمبيوتر ومعالجة اللغة الطبيعية.",
      icon: <FaBrain />,
      gradient: "from-[#3562f4] to-[#5d7eff]",
      features: [
        language === "en" ? "Machine Learning Models" : "نماذج التعلم الآلي",
        language === "en" ? "Computer Vision" : "رؤية الكمبيوتر",
        language === "en" ? "NLP Processing" : "معالجة اللغة الطبيعية",
      ],
    },
    {
      id: 2,
      title: language === "en" ? "Web Development" : "تطوير الويب",
      description:
        language === "en"
          ? "Cutting-edge web applications built with modern frameworks, featuring responsive design and optimal performance."
          : "تطبيقات ويب متطورة مبنية بأحدث الأطر، تتميز بتصميم متجاوب وأداء مثالي.",
      icon: <FaLaptopCode />,
      gradient: "from-[#9435f4] to-[#a855f7]",
      features: [
        language === "en" ? "React & Next.js" : "React و Next.js",
        language === "en" ? "Full-Stack Solutions" : "حلول متكاملة",
        language === "en" ? "Cloud Deployment" : "نشر سحابي",
      ],
    },
    {
      id: 3,
      title: language === "en" ? "Mobile Applications" : "تطبيقات الجوال",
      description:
        language === "en"
          ? "Native and cross-platform mobile solutions that deliver exceptional performance and intuitive interfaces."
          : "حلول جوال أصلية ومتعددة المنصات توفر أداءً استثنائياً وواجهات بديهية.",
      icon: <FaMobileAlt />,
      gradient: "from-[#67C6E3] to-[#7dd3fc]",
      features: [
        language === "en" ? "iOS & Android" : "iOS و Android",
        language === "en" ? "React Native" : "React Native",
        language === "en" ? "App Store Optimization" : "تحسين متجر التطبيقات",
      ],
    },
    {
      id: 4,
      title: language === "en" ? "Game Development" : "تطوير الألعاب",
      description:
        language === "en"
          ? "Immersive gaming experiences built with Unity, featuring stunning graphics and engaging gameplay mechanics."
          : "تجارب ألعاب غامرة مبنية بـ Unity، تتميز برسومات مذهلة وآليات لعب جذابة.",
      icon: <FaGamepad />,
      gradient: "from-[#3562f4] via-[#9435f4] to-[#67C6E3]",
      features: [
        language === "en" ? "Unity 3D Engine" : "محرك Unity 3D",
        language === "en" ? "Multi-platform" : "متعدد المنصات",
        language === "en" ? "VR/AR Ready" : "جاهز للواقع الافتراضي",
      ],
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full py-20 relative overflow-hidden bg-global-color rounded-3xl"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#3562f4]/5 via-transparent to-[#9435f4]/5" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full opacity-20"
            style={{
              backgroundColor:
                i % 3 === 0 ? "#3562f4" : i % 3 === 1 ? "#9435f4" : "#67C6E3",
              top: `${20 + i * 15}%`,
              left: `${10 + i * 15}%`,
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, ease: "easeOut" },
            },
          }}
          initial="hidden"
          animate={titleControls}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-white/80 border border-[#3562f4]/20 rounded-full px-6 py-2 mb-6"
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: {
                opacity: 1,
                scale: 1,
                transition: { duration: 0.5, delay: 0.2 },
              },
            }}
          >
            <HiBolt className="text-[#3562f4] text-lg" />
            <span className="text-transparent bg-gradient-to-r from-[#3562f4] to-[#9435f4] bg-clip-text font-bold">
              {language === "en" ? "Our Services" : "خدماتنا"}
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 leading-tight"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, delay: 0.4 },
              },
            }}
          >
            <span className="text-transparent bg-gradient-to-r from-[#3562f4] to-[#9435f4] bg-clip-text">
              {language === "en" ? "Professional" : "خدمات"}
            </span>
            <br />
            <span className="text-[#1B1B1F]">
              {language === "en" ? "Solutions" : "احترافية"}
            </span>
          </motion.h1>

          <motion.p
            className="text-lg text-[#1B1B1F]/70 max-w-2xl mx-auto"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, delay: 0.6 },
              },
            }}
          >
            {language === "en"
              ? "Transform your business with our comprehensive suite of cutting-edge technology solutions."
              : "حول أعمالك مع مجموعتنا الشاملة من حلول التكنولوجيا المتطورة."}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <div className="bg-white/80 backdrop-blur-sm border border-white/40 rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-[#3562f4] to-[#9435f4] rounded-full flex items-center justify-center">
              <FaRocket className="text-xl text-white" />
            </div>

            <h2 className="text-3xl font-black text-[#1B1B1F] mb-4">
              {language === "en" ? "Ready to Get Started?" : "جاهز للبدء؟"}
            </h2>

            <p className="text-[#1B1B1F]/70 mb-6">
              {language === "en"
                ? "Let's discuss how we can help you achieve your goals with our expert solutions."
                : "دعنا نناقش كيف يمكننا مساعدتك في تحقيق أهدافك بحلولنا الخبيرة."}
            </p>

            <motion.a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#3562f4] to-[#9435f4] text-white rounded-xl font-bold shadow-lg"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 15px 30px rgba(53, 98, 244, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {language === "en" ? "Get Started" : "ابدأ الآن"}
              <FaArrowRight />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
