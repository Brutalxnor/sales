"use client";

import {
  FaCode,
  FaMobileAlt,
  FaServer,
  FaDatabase,
  FaCloud,
  FaRobot,
  FaArrowRight,
} from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useState, useRef, memo } from "react";
import { HiSparkles } from "react-icons/hi2";

type Language = "en" | "ar";

interface GridItem {
  id: number;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  icon: React.ReactNode;
  gradient: string;
  accentColor: string;
}

const gridItems: GridItem[] = [
  {
    id: 1,
    title: { en: "AI & Automation", ar: "الذكاء الاصطناعي والأتمتة" },
    description: {
      en: "Revolutionary AI solutions that transform business operations and automate complex workflows for maximum efficiency.",
      ar: "حلول ذكاء اصطناعي ثورية تحول عمليات الأعمال وتؤتمت سير العمل المعقد لتحقيق أقصى كفاءة.",
    },
    icon: <FaRobot />,
    gradient: "from-[#3562f4] to-[#9435f4]",
    accentColor: "#3562f4",
  },
  {
    id: 2,
    title: { en: "Custom Software Development", ar: "تطوير البرمجيات المخصصة" },
    description: {
      en: "Bespoke software architectures that solve complex business challenges and drive digital transformation.",
      ar: "بنيات برمجية مخصصة تحل تحديات الأعمال المعقدة وتقود التحول الرقمي.",
    },
    icon: <FaCode />,
    gradient: "from-[#9435f4] to-[#67C6E3]",
    accentColor: "#9435f4",
  },
  {
    id: 3,
    title: { en: "Mobile App Solutions", ar: "حلول تطبيقات الجوال" },
    description: {
      en: "Native and cross-platform mobile applications that deliver exceptional user experiences across all devices.",
      ar: "تطبيقات جوال أصلية ومتعددة المنصات توفر تجارب مستخدم استثنائية عبر جميع الأجهزة.",
    },
    icon: <FaMobileAlt />,
    gradient: "from-[#67C6E3] to-[#3562f4]",
    accentColor: "#67C6E3",
  },
  {
    id: 4,
    title: { en: "Cloud Infrastructure", ar: "البنية التحتية السحابية" },
    description: {
      en: "Scalable cloud solutions that ensure high performance, security, and reliability for enterprise applications.",
      ar: "حلول سحابية قابلة للتوسع تضمن الأداء العالي والأمان والموثوقية لتطبيقات المؤسسات.",
    },
    icon: <FaCloud />,
    gradient: "from-[#3562f4] to-[#67C6E3]",
    accentColor: "#3562f4",
  },
  {
    id: 5,
    title: { en: "Database Architecture", ar: "هندسة قواعد البيانات" },
    description: {
      en: "Intelligent data ecosystems that transform raw information into actionable business intelligence.",
      ar: "أنظمة بيانات ذكية تحول المعلومات الخام إلى ذكاء أعمال قابل للتنفيذ.",
    },
    icon: <FaDatabase />,
    gradient: "from-[#9435f4] to-[#67C6E3]",
    accentColor: "#9435f4",
  },
  {
    id: 6,
    title: { en: "Enterprise Systems", ar: "أنظمة المؤسسات" },
    description: {
      en: "Robust backend architectures delivering unmatched performance, security, and scalability for global operations.",
      ar: "بنيات خلفية قوية توفر أداءً لا مثيل له وأمانًا وقابلية للتوسع للعمليات العالمية.",
    },
    icon: <FaServer />,
    gradient: "from-[#67C6E3] to-[#9435f4]",
    accentColor: "#67C6E3",
  },
];

// Optimized GridItem component with memoization
const GridItemComponent = memo<{
  item: GridItem;
  language: Language;
  index: number;
}>(({ item, language, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      initial="hidden"
      animate={controls}
      className="relative group"
    >
      <motion.div
        className="relative overflow-hidden rounded-2xl bg-white/90 backdrop-blur-sm border border-white/50 shadow-lg transition-all duration-300 group-hover:shadow-xl"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{
          y: -8,
          scale: 1.02,
          boxShadow: `0 20px 40px -12px ${item.accentColor}30`,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
        />

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full opacity-20"
              style={{
                backgroundColor: item.accentColor,
                top: `${20 + i * 15}%`,
                left: `${10 + i * 15}%`,
              }}
              animate={
                isHovered
                  ? {
                      y: [-5, -15, -5],
                      opacity: [0.2, 0.6, 0.2],
                    }
                  : {}
              }
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 p-6">
          <div className="flex justify-center items-center mb-6 relative">
            <motion.div
              className="w-16 h-16 rounded-xl flex items-center justify-center"
              style={{
                background: isHovered
                  ? `linear-gradient(135deg, ${item.accentColor}, ${item.accentColor}dd)`
                  : `${item.accentColor}15`,
                border: `2px solid ${item.accentColor}30`,
              }}
              whileHover={{ scale: 1.1, rotate: 3 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="text-3xl"
                style={{ color: isHovered ? "white" : item.accentColor }}
                animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                {item.icon}
              </motion.div>
            </motion.div>

            <motion.div
              className="absolute inset-0 rounded-xl blur-xl"
              style={{ backgroundColor: item.accentColor }}
              animate={
                isHovered
                  ? { scale: 1.5, opacity: 0.2 }
                  : { scale: 1, opacity: 0 }
              }
              transition={{ duration: 0.3 }}
            />
          </div>

          <h2 className="text-xl font-bold text-center mb-3 text-[#1B1B1F]">
            {item.title[language]}
          </h2>

          <p className="text-sm text-center text-[#1B1B1F]/70 leading-relaxed mb-4">
            {item.description[language]}
          </p>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0 }}
            animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          ></motion.div>
        </div>

        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none border-2 border-transparent"
          style={{
            background: isHovered
              ? `linear-gradient(135deg, ${item.accentColor}40, transparent, ${item.accentColor}40) border-box`
              : "transparent",
          }}
          animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
});

GridItemComponent.displayName = "GridItemComponent";

const Grid: React.FC = () => {
  const { language } = useLanguage() as { language: Language };
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleControls = useAnimation();
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      titleControls.start("visible");
    }
  }, [isInView, titleControls]);

  const getTitle = (en: string, ar: string): string =>
    language === "en" ? en : ar;

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full py-24 relative overflow-hidden bg-global-color rounded-3xl"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#3562f4]/5 via-transparent to-[#9435f4]/5" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full opacity-20"
            style={{
              backgroundColor:
                i % 3 === 0 ? "#3562f4" : i % 3 === 1 ? "#9435f4" : "#67C6E3",
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8,
            }}
          />
        ))}
      </div>

      <div className="mb-16 text-center relative z-10">
        <motion.div
          className="inline-flex items-center gap-2 bg-white/80 border border-[#3562f4]/20 rounded-full px-6 py-2 mb-6"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
          initial="hidden"
          animate={titleControls}
        >
          <HiSparkles className="text-[#3562f4] text-lg" />
          <span className="text-transparent bg-gradient-to-r from-[#3562f4] to-[#9435f4] bg-clip-text font-bold">
            {getTitle("Our Expertise", "خبراتنا")}
          </span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-6xl font-black mb-4"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, delay: 0.2 },
            },
          }}
          initial="hidden"
          animate={titleControls}
        >
          <span className="text-transparent bg-gradient-to-r from-[#3562f4] to-[#9435f4] bg-clip-text">
            {getTitle("Prime", "برايم")}
          </span>
          <span className="text-[#1B1B1F]">
            {" "}
            {getTitle("Solutions", "الحلول")}
          </span>
        </motion.h1>

        <motion.p
          className="max-w-2xl mx-auto text-lg text-[#1B1B1F]/70"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, delay: 0.4 },
            },
          }}
          initial="hidden"
          animate={titleControls}
        >
          {language === "en"
            ? "Transforming ambitious visions into powerful digital realities with cutting-edge technology solutions."
            : "تحويل الرؤى الطموحة إلى واقع رقمي قوي بحلول تقنية متطورة."}
        </motion.p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridItems.map((item, index) => (
            <GridItemComponent
              key={item.id}
              item={item}
              language={language}
              index={index}
            />
          ))}
        </div>
      </div>

      <div className="absolute -bottom-32 -right-32 w-64 h-64 rounded-full bg-gradient-to-r from-[#3562f4]/5 to-[#9435f4]/5 blur-3xl" />
      <div className="absolute -top-32 -left-32 w-64 h-64 rounded-full bg-gradient-to-r from-[#67C6E3]/5 to-[#3562f4]/5 blur-3xl" />
    </section>
  );
};

export default Grid;
