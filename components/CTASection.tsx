"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, useAnimation, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { FaArrowRight, FaRocket, FaStar } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

const CTASection = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 overflow-hidden bg-global-color rounded-3xl"
      id="cta"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#3562f4]/10 via-[#9435f4]/5 to-[#67C6E3]/10" />

        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `
              radial-gradient(circle at 25% 25%, #3562f4 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, #9435f4 0%, transparent 50%),
              radial-gradient(circle at 50% 10%, #67C6E3 0%, transparent 50%)
            `,
          }}
        />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full opacity-40"
            style={{
              backgroundColor:
                i % 3 === 0 ? "#3562f4" : i % 3 === 1 ? "#9435f4" : "#67C6E3",
              top: `${20 + i * 20}%`,
              left: `${20 + i * 15}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.4, 0.2],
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
          className="text-center"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: "easeOut" },
            },
          }}
          initial="hidden"
          animate={controls}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-xl border-2 border-[#3562f4]/20 rounded-full px-8 py-3 mb-8 shadow-lg"
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: {
                opacity: 1,
                scale: 1,
                transition: { duration: 0.6, ease: "easeOut", delay: 0.2 },
              },
            }}
          >
            <HiSparkles className="text-[#3562f4] text-xl" />
            <span className="text-transparent bg-gradient-to-r from-[#3562f4] to-[#9435f4] bg-clip-text font-bold text-lg">
              {language === "en" ? "Portfolio Showcase" : "معرض الأعمال"}
            </span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-yellow-500 text-xs" />
              ))}
            </div>
          </motion.div>

          <motion.h2
            className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-tight"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: "easeOut", delay: 0.4 },
              },
            }}
          >
            <span className="text-transparent bg-gradient-to-r from-[#3562f4] via-[#9435f4] to-[#67C6E3] bg-clip-text">
              {language === "en" ? "Explore" : "استكشف"}
            </span>
            <br />
            <span className="text-[#1B1B1F]">
              {language === "en" ? "Our Masterpieces" : "روائعنا"}
            </span>

            <motion.div
              className="mx-auto mt-4 h-2 rounded-full"
              style={{
                background: "linear-gradient(90deg, #3562f4, #9435f4, #67C6E3)",
                width: "40%",
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl text-[#1B1B1F]/70 mb-12 max-w-4xl mx-auto leading-relaxed"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: "easeOut", delay: 0.6 },
              },
            }}
          >
            {language === "en"
              ? "Discover our portfolio of cutting-edge projects that showcase innovation, quality, and exceptional results across diverse industries."
              : "اكتشف محفظة أعمالنا من المشاريع المتطورة التي تعرض الابتكار والجودة والنتائج الاستثنائية عبر صناعات متنوعة."}
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-8 mb-12"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: "easeOut", delay: 0.8 },
              },
            }}
          >
            {[
              {
                number: "50+",
                label: language === "en" ? "Projects" : "مشروع",
              },
              {
                number: "98%",
                label: language === "en" ? "Success Rate" : "معدل النجاح",
              },
              {
                number: "70+",
                label: language === "en" ? "Happy Clients" : "عميل سعيد",
              },
            ].map((metric, i) => (
              <motion.div
                key={i}
                className="text-center bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-[#3562f4]/20 shadow-lg min-w-[140px]"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl font-black text-transparent bg-gradient-to-r from-[#3562f4] to-[#9435f4] bg-clip-text">
                  {metric.number}
                </div>
                <div className="text-[#1B1B1F]/70 font-semibold text-sm">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.8 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.8, ease: "easeOut", delay: 1 },
              },
            }}
          >
            <Link href="/projects">
              <motion.button
                className="group relative px-12 py-4 bg-gradient-to-r from-[#3562f4] to-[#9435f4] rounded-2xl font-bold text-white text-xl shadow-2xl shadow-[#3562f4]/25 overflow-hidden"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 25px 50px -12px rgba(53, 98, 244, 0.4)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#9435f4] to-[#67C6E3] opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />

                <span className="relative z-10 flex items-center gap-3">
                  <FaRocket className="text-2xl" />
                  {language === "en" ? "View Our Projects" : "عرض مشاريعنا"}
                  <FaArrowRight className="text-lg group-hover:translate-x-2 transition-transform duration-300" />
                </span>
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
