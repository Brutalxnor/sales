"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import Link from "next/link";
import { FaRocket, FaArrowRight, FaCheckCircle } from "react-icons/fa";

const Hero = () => {
  const { language } = useLanguage();

  return (
    <div className="relative mt-8 min-h-screen bg-global-color px-4 py-16 rounded-3xl">
      <div className="absolute inset-0 bg-gradient-to-br from-[#3562f4]/10 via-transparent to-[#9435f4]/5 rounded-3xl" />

      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/90 border border-[#3562f4]/20 rounded-full px-4 py-2 mb-8"
          >
            <div className="w-2 h-2 bg-[#3562f4] rounded-full animate-pulse" />
            <span className="text-[#3562f4] font-semibold text-sm">
              {language === "en"
                ? "Transforming Businesses Worldwide"
                : "نحول الأعمال عالمياً"}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-5xl sm:text-6xl lg:text-8xl font-black mb-6 leading-tight ${
              language === "ar" ? "arabic-font" : ""
            }`}
          >
            <span className="text-transparent bg-gradient-to-r from-[#3562f4] to-[#9435f4] bg-clip-text">
              {language === "en" ? "PRIME" : "برايم"}
            </span>
            <br />
            <span className="text-[#1B1B1F]">
              {language === "en" ? "SOFTWORKS" : "سوفتوركس"}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className={`text-lg sm:text-xl text-[#1B1B1F]/70 mb-12 max-w-2xl mx-auto leading-relaxed ${
              language === "ar" ? "arabic-font" : ""
            }`}
          >
            {language === "en"
              ? "We transform ambitious ideas into revolutionary digital experiences that scale globally."
              : "نحول الأفكار الطموحة إلى تجارب رقمية ثورية تتوسع عالمياً."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-8 mb-12"
          >
            {[
              {
                number: "50+",
                label: language === "en" ? "Projects" : "مشروع",
              },
              { number: "98%", label: language === "en" ? "Success" : "نجاح" },
              { number: "24/7", label: language === "en" ? "Support" : "دعم" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-black text-[#3562f4] mb-1">
                  {stat.number}
                </div>
                <div className="text-[#1B1B1F]/60 font-medium text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <Link href="/contact">
              <button className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#3562f4] to-[#9435f4] rounded-xl font-bold text-white text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200">
                <span className="flex items-center justify-center gap-3">
                  <FaRocket />
                  {language === "en" ? "Start Your Project" : "ابدأ مشروعك"}
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </Link>

            <Link href="/projects">
              <button className="w-full sm:w-auto px-8 py-4 bg-white/90 border border-[#3562f4]/30 rounded-xl font-bold text-[#3562f4] text-lg hover:bg-white transition-all duration-200">
                {language === "en" ? "View Our Work" : "شاهد أعمالنا"}
              </button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {[
              language === "en" ? "AI-Powered" : "ذكاء اصطناعي",
              language === "en" ? "Custom Dev" : "تطوير مخصص",
              language === "en" ? "Global Scale" : "توسع عالمي",
            ].map((feature, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-white/80 px-3 py-2 rounded-full"
              >
                <FaCheckCircle className="text-[#3562f4] text-sm" />
                <span className="text-[#1B1B1F]/70 font-medium text-sm">
                  {feature}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
