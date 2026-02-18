"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import { useCompanies } from "@/data";

export default function TestimonialsSection() {
  const { language } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const animationId = useRef<number>(0);
  const scrollPosition = useRef(0);
  const isMobile = useRef(false);

  // Check if device is mobile
  useEffect(() => {
    isMobile.current =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
  }, []);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const cloneItems = () => {
      const originalItems = Array.from(scrollContainer.children);
      originalItems.forEach((item) => {
        const clone = item.cloneNode(true);
        scrollContainer.appendChild(clone);
      });
    };

    const scroll = () => {
      if (isDragging.current || isMobile.current) {
        animationId.current = requestAnimationFrame(scroll);
        return;
      }

      scrollPosition.current += 0.5;
      if (scrollPosition.current >= scrollContainer.scrollWidth / 2) {
        scrollPosition.current = 0;
      }

      scrollContainer.style.transform = `translateX(-${scrollPosition.current}px)`;
      animationId.current = requestAnimationFrame(scroll);
    };

    cloneItems();

    // Only start auto-scroll on desktop
    if (!isMobile.current) {
      animationId.current = requestAnimationFrame(scroll);
    }

    // Mouse event handlers (desktop only)
    const handleMouseDown = (e: MouseEvent) => {
      if (isMobile.current) return;
      isDragging.current = true;
      startX.current = e.pageX - scrollContainer.offsetLeft;
      scrollLeft.current = scrollPosition.current;
      scrollContainer.style.transition = "none";
      document.body.style.userSelect = "none";
    };

    const handleMouseUp = () => {
      if (isMobile.current) return;
      isDragging.current = false;
      scrollContainer.style.transition = "transform 0.3s ease";
      document.body.style.userSelect = "";
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current || isMobile.current) return;
      e.preventDefault();
      const x = e.pageX - scrollContainer.offsetLeft;
      const walk = x - startX.current;
      scrollPosition.current = scrollLeft.current - walk;
      if (scrollPosition.current < 0) scrollPosition.current = 0;
      scrollContainer.style.transform = `translateX(-${scrollPosition.current}px)`;
    };

    // Only add mouse events on desktop
    if (!isMobile.current) {
      scrollContainer.addEventListener("mousedown", handleMouseDown);
      scrollContainer.addEventListener("mouseup", handleMouseUp);
      scrollContainer.addEventListener("mouseleave", handleMouseUp);
      scrollContainer.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      cancelAnimationFrame(animationId.current);
      if (!isMobile.current) {
        scrollContainer.removeEventListener("mousedown", handleMouseDown);
        scrollContainer.removeEventListener("mouseup", handleMouseUp);
        scrollContainer.removeEventListener("mouseleave", handleMouseUp);
        scrollContainer.removeEventListener("mousemove", handleMouseMove);
      }
      document.body.style.userSelect = "";
    };
  }, []);

  // Fixed testimonials data (language won't change during scroll)
  const testimonials = React.useMemo(
    () => [
      {
        name: "Captain Asyuty",
        image: "/avatars/captain-asyuty.jpg",
        location: language === "en" ? "Egypt" : "مصر",
        role:
          language === "en"
            ? "Professional Gym Coach & Fitness Expert"
            : "مدرب جيم محترف وخبير لياقة بدنية",
        text:
          language === "en"
            ? "Prime Softworks transformed my fitness business completely! The platform they built handles all my clients, workout plans, and progress tracking seamlessly. My revenue increased by 300% in just 6 months. Their technical expertise is unmatched!"
            : "برايم سوفت ووركس غيرت أعمال اللياقة البدنية تماماً! المنصة التي بنوها تدير جميع عملائي وخطط التمارين وتتبع التقدم بسلاسة. ازدادت أرباحي بنسبة 300٪ في 6 أشهر فقط. خبرتهم التقنية لا مثيل لها!",
        company: "CaptainAsyuty.com",
        rating: 5,
      },
      {
        name: "Ahmed S.",
        image: "/avatars/ahmed-nursery.jpg",
        location: language === "en" ? "United Kingdom" : "المملكة المتحدة",
        role:
          language === "en"
            ? "MyNursery Platform Founder"
            : "مؤسس منصة MyNursery",
        text:
          language === "en"
            ? "Working with Prime Softworks on MyNursery has been incredible! They built an AI-enhanced platform that revolutionizes how nurseries operate in the UK. The real-time analytics and parent communication features are game-changing. Highly recommend!"
            : "العمل مع برايم سوفت ووركس على MyNursery كان رائعاً! بنوا منصة معززة بالذكاء الاصطناعي تحدث ثورة في طريقة عمل الحضانات في المملكة المتحدة. التحليلات الفورية وميزات التواصل مع الأهل مذهلة!",
        company: "MyNursery AI Platform",
        rating: 5,
      },
      {
        name: "Mazen K.",
        image: "/avatars/mazen-kokita.jpg",
        location: language === "en" ? "UAE" : "الإمارات",
        role:
          language === "en"
            ? "Kokita Brushes CEO"
            : "المدير التنفيذي لـ Kokita Brushes",
        text:
          language === "en"
            ? "The AI-powered e-commerce platform Prime Softworks built for Kokita Brushes exceeded all expectations! Sales increased by 400% with their intelligent product recommendations and automated customer service. ROI was visible within weeks!"
            : "منصة التجارة الإلكترونية المدعومة بالذكاء الاصطناعي التي بناها برايم سوفت ووركس لـ Kokita Brushes فاقت كل التوقعات! زادت المبيعات بنسبة 400٪ مع توصيات المنتجات الذكية وخدمة العملاء الآلية!",
        company: "Kokita Brushes",
        rating: 5,
      },
      {
        name: "Prof. Mohamed ElHadary",
        image: "/avatars/prof-elhadary.jpg",
        location: language === "en" ? "Egypt" : "مصر",
        role:
          language === "en"
            ? "EESC Founder & Engineering Expert"
            : "مؤسس EESC وخبير هندسي",
        text:
          language === "en"
            ? "Prime Softworks delivered a world-class engineering company website for EESC. The multilingual platform perfectly showcases our partnerships with BMW, Nissan, and GM. Their attention to detail and professional execution is outstanding!"
            : "برايم سوفت ووركس سلمت موقع شركة هندسية على مستوى عالمي لـ EESC. المنصة متعددة اللغات تعرض شراكاتنا مع BMW ونيسان وجنرال موتورز بشكل مثالي. اهتمامهم بالتفاصيل والتنفيذ المحترف رائع!",
        company: "Egyptian Engineering Services",
        rating: 5,
      },
      {
        name: "Ahmed T.",
        image: "/avatars/ahmed-tax.jpg",
        location: language === "en" ? "Canada" : "كندا",
        role:
          language === "en"
            ? "AI Tax Automation SaaS Founder"
            : "مؤسس نظام أتمتة الضرائب بالذكاء الاصطناعي",
        text:
          language === "en"
            ? "The AI tax automation SaaS that Prime Softworks built is revolutionary! It processes thousands of tax documents automatically with 99.8% accuracy. We scaled from 0 to $50K MRR in 4 months. Exceptional work!"
            : "نظام أتمتة الضرائب بالذكاء الاصطناعي الذي بناه برايم سوفت ووركس ثوري! يعالج آلاف وثائق الضرائب تلقائياً بدقة 99.8٪. توسعنا من 0 إلى 50 ألف دولار شهرياً في 4 أشهر!",
        company: "TaxAI Solutions",
        rating: 5,
      },
      {
        name: "Sarah M.",
        image: "/avatars/sarah-upwork.jpg",
        location: language === "en" ? "United States" : "الولايات المتحدة",
        role:
          language === "en"
            ? "E-commerce Business Owner"
            : "مالكة متجر إلكتروني",
        text:
          language === "en"
            ? "Prime Softworks built our entire e-commerce platform from scratch. The conversion rate increased by 250% and the loading speed is lightning fast. Best investment we've made for our business!"
            : "برايم سوفت ووركس بنت منصة التجارة الإلكترونية بالكامل من الصفر. معدل التحويل زاد بنسبة 250٪ وسرعة التحميل سريعة جداً. أفضل استثمار قمنا به لأعمالنا!",
        company: "Upwork Client",
        rating: 5,
      },
    ],
    [language]
  ); // Only recalculate when language changes

  // Companies data
  const companies = useCompanies(); // Using hook to get companies data

  return (
    <section
      id="testimonials"
      className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-purple-50 overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-gradient-to-r from-purple-100 to-blue-100 px-8 py-3 rounded-full mb-6 border border-purple-200">
              <span className="text-purple-700 font-bold uppercase tracking-wider text-sm">
                {language === "en"
                  ? "CLIENT SUCCESS STORIES"
                  : "قصص نجاح العملاء"}
              </span>
            </div>
            <motion.h1
              className="text-5xl md:text-6xl font-extrabold mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.span
                className="bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent inline-block"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                {language === "en" ? "Transforming Businesses" : "نحول الأعمال"}
              </motion.span>
            </motion.h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              {language === "en"
                ? "Join 70+ satisfied clients who have revolutionized their businesses with our cutting-edge solutions"
                : "انضم إلى أكثر من 500 عميل راضٍ ثوروا أعمالهم بحلولنا المتطورة"}
            </p>
          </motion.div>

          {/* Stats Cards - Responsive grid with full graphics */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-8 mb-16 max-w-7xl mx-auto px-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Happy Clients Card - Full graphics preserved */}
            <motion.div
              className="bg-gradient-to-br from-purple-500 via-purple-600 to-purple-700 rounded-xl lg:rounded-3xl p-3 sm:p-6 lg:p-8 shadow-xl lg:shadow-2xl border border-purple-300 text-center relative overflow-hidden group cursor-pointer transform hover:scale-105 transition-all duration-500"
              whileHover={{
                rotateY: 5,
                rotateX: 5,
                scale: 1.05,
                boxShadow: "0 25px 50px -12px rgba(147, 51, 234, 0.5)",
              }}
              initial={{ rotateY: 0, rotateX: 0 }}
            >
              {/* Full animated background particles */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(15)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 lg:w-2 h-1 lg:h-2 bg-white/20 rounded-full"
                    animate={{
                      x: [0, Math.random() * 200 - 100],
                      y: [0, Math.random() * 200 - 100],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                  />
                ))}
              </div>

              {/* Glowing effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400/30 to-pink-400/30 rounded-xl lg:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Full complex icon with all animations */}
              <motion.div
                className="relative z-10 mb-2 lg:mb-4"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {/* Outer rotating ring */}
                <motion.div
                  className="absolute -inset-1 lg:-inset-2 rounded-full border-2 lg:border-4 border-dashed border-[#3562f4]/30"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* Pulsing glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-[#3562f4]"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.1, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Main icon container */}
                <div className="w-8 lg:w-16 h-8 lg:h-16 mx-auto bg-gradient-to-br from-[#3562f4] to-[#6590ff] rounded-full flex items-center justify-center shadow-lg border border-white/50 relative backdrop-blur-sm">
                  {/* Floating particles */}
                  <motion.div
                    className="absolute w-1 lg:w-2 h-1 lg:h-2 bg-white rounded-full"
                    animate={{
                      x: [0, 10, 0],
                      y: [0, -10, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Icon with full animations */}
                  <motion.svg
                    className="w-4 lg:w-8 h-4 lg:h-8 text-white drop-shadow-lg"
                    viewBox="0 0 24 24"
                    animate={{
                      scale: [1, 1.1, 1],
                      filter: [
                        "drop-shadow(0 0 8px rgba(255,255,255,0.5))",
                        "drop-shadow(0 0 16px rgba(255,255,255,0.8))",
                        "drop-shadow(0 0 8px rgba(255,255,255,0.5))",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <path
                      fill="currentColor"
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"
                    />
                  </motion.svg>
                </div>

                {/* Sparkles */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-0.5 lg:w-1 h-0.5 lg:h-1 bg-white rounded-full"
                    initial={{ scale: 0, x: 0, y: 0 }}
                    animate={{
                      scale: [0, 1, 0],
                      x: [0, (i - 1) * 15, 0],
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.2,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </motion.div>

              {/* Number with full animations */}
              <motion.div
                className="text-2xl sm:text-3xl lg:text-5xl font-black text-[#1B1B1F] mb-1 lg:mb-3 relative z-10"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.6,
                  type: "spring",
                  bounce: 0.4,
                }}
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 2, delay: 0.8 }}
                  className="drop-shadow-xl lg:drop-shadow-2xl"
                  style={{
                    textShadow:
                      "2px 2px 4px rgba(0,0,0,0.3), 0 0 10px rgba(53,98,244,0.5)",
                  }}
                >
                  70+
                </motion.span>
                <motion.div
                  className="absolute -inset-1 lg:-inset-2 bg-[#3562f4]/30 rounded-lg blur-xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.4, 0.8, 0.4],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>

              <div
                className="text-[#1B1B1F] font-bold text-xs sm:text-sm lg:text-lg relative z-10"
                style={{
                  textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
                }}
              >
                {language === "en" ? "Happy Clients" : "عميل سعيد"}
              </div>

              {/* Full progress bar */}
              <div className="mt-2 lg:mt-4 h-1 lg:h-3 bg-gray-300 rounded-full overflow-hidden relative z-10 border border-[#3562f4] shadow-sm lg:shadow-lg">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#3562f4] via-[#9435f4] to-[#67C6E3] rounded-full shadow-inner"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, delay: 1 }}
                />
              </div>
            </motion.div>

            {/* Success Rate Card - Full graphics preserved */}
            <motion.div
              className="bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 rounded-xl lg:rounded-3xl p-3 sm:p-6 lg:p-8 shadow-xl lg:shadow-2xl border border-emerald-300 text-center relative overflow-hidden group cursor-pointer transform hover:scale-105 transition-all duration-500"
              whileHover={{
                rotateY: -5,
                rotateX: 5,
                scale: 1.05,
                boxShadow: "0 25px 50px -12px rgba(16, 185, 129, 0.5)",
              }}
            >
              {/* Full animated success checkmarks */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0.5, 1.2, 0.5],
                      y: [0, -100, -200],
                      x: [
                        Math.sin(i) * 30,
                        Math.sin(i + 2) * 60,
                        Math.sin(i + 4) * 30,
                      ],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: "easeInOut",
                    }}
                    style={{
                      left: `${(i * 100) / 12}%`,
                      top: "80%",
                    }}
                  >
                    <div className="relative">
                      <div className="absolute -inset-1 lg:-inset-2 bg-gradient-to-r from-emerald-400 to-teal-400 opacity-30 blur-lg" />
                      <div className="relative text-sm lg:text-lg font-bold bg-gradient-to-r from-emerald-200 to-teal-200 bg-clip-text text-transparent">
                        ✓
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Floating Success Messages */}
                {["Success", "Done", "Perfect", "100%"].map((text, i) => (
                  <motion.div
                    key={`text-${i}`}
                    className="absolute text-emerald-200/30 font-bold text-xs lg:text-sm"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0.8, 1, 0.8],
                      y: [-50, -150],
                      x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: i * 2,
                      ease: "easeOut",
                    }}
                    style={{
                      left: `${25 + i * 20}%`,
                      top: "60%",
                    }}
                  >
                    {text}
                  </motion.div>
                ))}

                {/* Sparkle Effects */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={`sparkle-${i}`}
                    className="absolute w-0.5 lg:w-1 h-0.5 lg:h-1 bg-emerald-300 rounded-full"
                    animate={{
                      scale: [0, 1.5, 0],
                      opacity: [0, 1, 0],
                      y: [0, -150],
                      x: [Math.random() * 200 - 100, Math.random() * 200 - 100],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.4,
                      ease: "easeOut",
                    }}
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: "70%",
                    }}
                  />
                ))}
              </div>

              {/* Pulsing glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-xl lg:rounded-3xl"
                animate={{
                  scale: [1, 1.05, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Icon */}
              <motion.div
                className="relative z-10 mb-2 lg:mb-4"
                whileHover={{ scale: 1.2, rotate: 180 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-8 lg:w-16 h-8 lg:h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <svg
                    className="w-4 lg:w-8 h-4 lg:h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    />
                  </svg>
                </div>
              </motion.div>

              <motion.div
                className="text-2xl sm:text-3xl lg:text-5xl font-black text-white mb-1 lg:mb-3 relative z-10"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.7,
                  type: "spring",
                  bounce: 0.4,
                }}
              >
                <motion.span
                  animate={{
                    textShadow: [
                      "0 0 10px rgba(255,255,255,0.5)",
                      "0 0 20px rgba(255,255,255,0.8)",
                      "0 0 10px rgba(255,255,255,0.5)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  98%
                </motion.span>
              </motion.div>

              <div className="text-white/90 font-bold text-xs sm:text-sm lg:text-lg relative z-10">
                {language === "en" ? "Success Rate" : "معدل النجاح"}
              </div>

              {/* Circular progress */}
              <div className="mt-2 lg:mt-4 relative z-10">
                <svg className="w-8 lg:w-16 h-8 lg:h-16 mx-auto transform -rotate-90">
                  <circle
                    cx="16"
                    cy="16"
                    r="12"
                    stroke="white"
                    strokeOpacity="0.2"
                    strokeWidth="2"
                    fill="transparent"
                  />
                  <motion.circle
                    cx="16"
                    cy="16"
                    r="12"
                    stroke="white"
                    strokeWidth="2"
                    fill="transparent"
                    strokeDasharray={75.4}
                    initial={{ strokeDashoffset: 75.4 }}
                    animate={{ strokeDashoffset: 75.4 * 0.02 }}
                    transition={{ duration: 2, delay: 1.2 }}
                  />
                </svg>
              </div>
            </motion.div>

            {/* 24/7 Support Card - Full graphics preserved */}
            <motion.div
              className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-xl lg:rounded-3xl p-3 sm:p-6 lg:p-8 shadow-xl lg:shadow-2xl border border-blue-300 text-center relative overflow-hidden group cursor-pointer transform hover:scale-105 transition-all duration-500"
              whileHover={{
                rotateY: 5,
                rotateX: -5,
                scale: 1.05,
                boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.5)",
              }}
            >
              {/* Full clock animation background */}
              <div className="absolute inset-0 overflow-hidden">
                <motion.div
                  className="absolute top-1/2 left-1/2 w-16 lg:w-32 h-16 lg:h-32 border-2 lg:border-4 border-white/10 rounded-full"
                  style={{ x: "-50%", y: "-50%" }}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 60,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <motion.div
                    className="absolute top-1 lg:top-2 left-1/2 w-0.5 lg:w-1 h-6 lg:h-12 bg-white/20 origin-bottom"
                    style={{ x: "-50%" }}
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 12,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <motion.div
                    className="absolute top-3 lg:top-6 left-1/2 w-0.5 h-4 lg:h-8 bg-white/30 origin-bottom"
                    style={{ x: "-50%" }}
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </motion.div>
              </div>

              {/* Glowing orb */}
              <motion.div
                className="absolute top-1 lg:top-4 right-1 lg:right-4 w-2 lg:w-4 h-2 lg:h-4 bg-green-400 rounded-full z-10"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [1, 0.5, 1],
                  boxShadow: [
                    "0 0 10px rgba(34, 197, 94, 0.5)",
                    "0 0 25px rgba(34, 197, 94, 0.8)",
                    "0 0 10px rgba(34, 197, 94, 0.5)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              <motion.div
                className="relative z-10 mb-2 lg:mb-4"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="w-8 lg:w-16 h-8 lg:h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <svg
                    className="w-4 lg:w-8 h-4 lg:h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    />
                  </svg>
                </div>
              </motion.div>

              <motion.div
                className="text-xl sm:text-2xl lg:text-5xl font-black text-white mb-1 lg:mb-3 relative z-10"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.8,
                  type: "spring",
                  bounce: 0.4,
                }}
              >
                24/7
              </motion.div>

              <div className="text-white/90 font-bold text-xs sm:text-sm lg:text-lg relative z-10">
                {language === "en" ? "Support" : "دعم فني"}
              </div>

              {/* Live indicator */}
              <div className="mt-1 lg:mt-4 flex items-center justify-center space-x-1 lg:space-x-2 relative z-10">
                <motion.div
                  className="w-1.5 lg:w-3 h-1.5 lg:h-3 bg-green-400 rounded-full"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <span className="text-white/80 text-xs lg:text-sm font-medium">
                  {language === "en" ? "Live Now" : "متاح الآن"}
                </span>
              </div>
            </motion.div>

            {/* Average Rating Card - Full graphics preserved */}
            <motion.div
              className="bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 rounded-xl lg:rounded-3xl p-3 sm:p-6 lg:p-8 shadow-xl lg:shadow-2xl border border-amber-300 text-center relative overflow-hidden group cursor-pointer transform hover:scale-105 transition-all duration-500"
              whileHover={{
                rotateY: -5,
                rotateX: -5,
                scale: 1.05,
                boxShadow: "0 25px 50px -12px rgba(245, 158, 11, 0.5)",
              }}
            >
              {/* Full floating stars */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-white/20 text-sm lg:text-xl"
                    animate={{
                      y: [100, -20],
                      x: [0, Math.sin(i) * 50],
                      opacity: [0, 1, 0],
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 6 + Math.random() * 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                    style={{
                      left: `${Math.random() * 100}%`,
                    }}
                  >
                    ⭐
                  </motion.div>
                ))}
              </div>

              {/* Sparkle effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-xl lg:rounded-3xl"
                animate={{
                  opacity: [0.3, 0.7, 0.3],
                  scale: [1, 1.02, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              <motion.div
                className="relative z-10 mb-2 lg:mb-4"
                whileHover={{
                  scale: 1.2,
                  rotate: [0, -10, 10, -10, 0],
                }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-8 lg:w-16 h-8 lg:h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <motion.svg
                    className="w-4 lg:w-8 h-4 lg:h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    animate={{
                      filter: [
                        "drop-shadow(0 0 5px rgba(255,255,255,0.5))",
                        "drop-shadow(0 0 15px rgba(255,255,255,0.8))",
                        "drop-shadow(0 0 5px rgba(255,255,255,0.5))",
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                </div>
              </motion.div>

              <motion.div
                className="text-2xl sm:text-3xl lg:text-5xl font-black text-white mb-1 lg:mb-3 relative z-10"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.9,
                  type: "spring",
                  bounce: 0.4,
                }}
              >
                <motion.span
                  animate={{
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  5★
                </motion.span>
              </motion.div>

              <div className="text-white/90 font-bold text-xs sm:text-sm lg:text-lg relative z-10">
                {language === "en" ? "Rating" : "التقييم"}
              </div>

              {/* Full star rating animation */}
              <div className="mt-1 lg:mt-4 flex justify-center space-x-0.5 lg:space-x-1 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 1.2 + i * 0.1,
                      type: "spring",
                      bounce: 0.6,
                    }}
                  >
                    <motion.span
                      className="text-white text-xs lg:text-lg"
                      whileHover={{ scale: 1.3, rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      ⭐
                    </motion.span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Enhanced testimonial carousel */}
          <motion.div
            className="relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {/* Gradient fades */}
            <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-purple-50 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-purple-50 to-transparent z-10 pointer-events-none"></div>

            <div
              className={`overflow-hidden mx-auto relative ${
                isMobile.current ? "overflow-x-auto" : ""
              }`}
            >
              <div
                ref={scrollRef}
                className={`flex py-8 ${
                  isMobile.current ? "" : "cursor-grab active:cursor-grabbing"
                }`}
                style={{ willChange: "transform" }}
              >
                {testimonials.map((item, index) => (
                  <div
                    key={`testimonial-${index}`}
                    className="flex-shrink-0 w-[400px] mx-4 bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-purple-100 relative overflow-hidden group"
                  >
                    {/* Background gradient on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    {/* Quote icon */}
                    <div className="absolute top-6 right-6 text-purple-200 z-10">
                      <FaQuoteLeft size={28} className="text-black" />
                    </div>

                    {/* Content */}
                    <div className="relative z-20">
                      <div className="flex items-center">
                        {/* <div className="relative w-16 h-16 rounded-full overflow-hidden border-3 border-purple-200 mr-4 shadow-lg">
                          <Image
                            src={item.image}
                            alt={item.name}
                            layout="fill"
                            objectFit="cover"
                          />
                        </div> */}
                        <div>
                          <h4 className="font-bold text-xl text-gray-900">
                            {item.name}
                          </h4>
                          <p className="text-purple-600 font-medium text-sm mb-1">
                            {item.role}
                          </p>
                          <p className="text-gray-500 text-sm">
                            {item.location}
                          </p>
                        </div>
                      </div>

                      {/* Stars */}
                      <div className="flex mb-4 text-amber-400">
                        {[...Array(item.rating)].map((_, i) => (
                          <FaStar key={i} className="text-lg" />
                        ))}
                      </div>

                      {/* Testimonial text */}
                      <p className="text-gray-700 italic text-lg leading-relaxed mb-6 min-h-[120px]">
                        &ldquo;{item.text}&ldquo;
                      </p>

                      {/* Footer */}
                      <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="bg-purple-100 rounded-full h-8 w-8 flex items-center justify-center mr-3">
                            <span className="text-purple-600 font-bold text-sm">
                              ✓
                            </span>
                          </div>
                          <span className="text-gray-600 text-sm font-medium">
                            {item.company}
                          </span>
                        </div>
                        <div className="text-purple-600 text-sm font-bold">
                          {language === "en" ? "Verified Client" : "عميل موثق"}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Drag instruction */}
          <motion.div
            className="text-center mt-12 text-gray-600 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mr-3 text-purple-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 11-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-lg">
              {language === "en"
                ? isMobile.current
                  ? "Swipe to explore more success stories"
                  : "Drag to explore more success stories"
                : isMobile.current
                ? "اسحب لاستكشاف المزيد من قصص النجاح"
                : "اسحب لاستكشاف المزيد من قصص النجاح"}
            </span>
          </motion.div>

          {/* Companies Section */}
          <motion.div
            className="mt-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {language === "en"
                  ? "Trusted by Leading Companies"
                  : "تثق بنا الشركات الرائدة"}
              </h3>
              <p className="text-lg text-gray-700">
                {language === "en"
                  ? "Join these successful companies that have transformed their business with our solutions"
                  : "انضم إلى هذه الشركات الناجحة التي حولت أعمالها بحلولنا"}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
              {companies.map((company) => (
                <div
                  key={company.id}
                  className="flex md:max-w-60 max-w-32 gap-2 duration-300"
                >
                  <Image
                    src={company.img}
                    alt={company.name}
                    width={120}
                    height={60}
                    className="md:w-30 w-20 h-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
