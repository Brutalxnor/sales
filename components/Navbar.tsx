"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaBars,
  FaTimes,
  FaRocket,
  FaCode,
  FaEnvelope,
  FaHome,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language } = useLanguage();

  const allowedPages = ["/", "/contact", "/projects"];
  const shouldShowNavbar = allowedPages.includes(pathname);

  const navigation = [
    {
      name: language === "en" ? "Home" : "الرئيسية",
      href: "/",
      icon: <HiSparkles />,
      color: "#3562f4",
      gradient: "from-[#3562f4] to-[#5d7eff]",
    },
    {
      name: language === "en" ? "Projects" : "المشاريع",
      href: "/projects",
      icon: <FaCode />,
      color: "#9435f4",
      gradient: "from-[#9435f4] to-[#a855f7]",
    },
    {
      name: language === "en" ? "Contact" : "اتصل بنا",
      href: "/contact",
      icon: <FaEnvelope />,
      color: "#67C6E3",
      gradient: "from-[#67C6E3] to-[#7dd3fc]",
    },
  ];

  useEffect(() => {
    if (!shouldShowNavbar) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [shouldShowNavbar]);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  if (!shouldShowNavbar) {
    return null;
  }

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full backdrop-blur-2xl z-50 transition-all duration-700 ${
          scrolled
            ? "bg-white/90 shadow-2xl border-b-2 border-[#3562f4]/20"
            : "bg-white/70 shadow-xl"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* SIMPLIFIED Background - REDUCED FROM 15 TO 3 PARTICLES */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-[#3562f4]/5 via-transparent to-[#9435f4]/5" />
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full opacity-10"
              style={{
                backgroundColor:
                  i % 3 === 0 ? "#3562f4" : i % 3 === 1 ? "#9435f4" : "#67C6E3",
                top: `${30 + i * 30}%`,
                left: `${20 + i * 30}%`,
              }}
              animate={{
                y: [0, -10, 0],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 2,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            className={`flex justify-between items-center transition-all duration-700 ${
              scrolled ? "h-16" : "h-20"
            }`}
          >
            <motion.div
              className="flex-shrink-0 flex items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link href="/">
                <motion.div
                  className="cursor-pointer flex items-center gap-4"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    className={`rounded-2xl flex items-center justify-center shadow-xl transition-all duration-700 ${
                      scrolled ? "w-12 h-12" : "w-16 h-16"
                    }`}
                    style={{
                      background:
                        "linear-gradient(135deg, #3562f4, #9435f4, #67C6E3)",
                      boxShadow: scrolled
                        ? "0 10px 30px rgba(53, 98, 244, 0.3)"
                        : "0 15px 40px rgba(53, 98, 244, 0.4)",
                    }}
                  >
                    <FaRocket
                      className={`text-white ${
                        scrolled ? "text-xl" : "text-2xl"
                      }`}
                    />
                  </motion.div>

                  <div>
                    <motion.span
                      className={`font-black transition-all duration-700 ${
                        scrolled ? "text-2xl" : "text-3xl"
                      }`}
                    >
                      <span className="text-transparent bg-gradient-to-r from-[#3562f4] via-[#9435f4] to-[#67C6E3] bg-clip-text">
                        {language === "en" ? "PRIME" : "برايم"}
                      </span>
                      <span className="text-[#1B1B1F] ml-2">
                        {language === "en" ? "SOFTWORKS" : "سوفتوركس"}
                      </span>
                    </motion.span>

                    {!scrolled && (
                      <motion.div
                        className="text-xs text-[#1B1B1F]/60 font-medium mt-1"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                      >
                        {language === "en"
                          ? "Digital Innovation"
                          : "الابتكار الرقمي"}
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </Link>
            </motion.div>

            <div className="hidden md:flex md:items-center space-x-3">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: index * 0.15 }}
                >
                  <Link href={item.href}>
                    <motion.div
                      className={`relative cursor-pointer flex items-center gap-3 px-8 py-4 rounded-2xl font-bold transition-all duration-500 overflow-hidden group ${
                        pathname === item.href
                          ? "text-white shadow-2xl"
                          : "text-[#1B1B1F]/80 hover:text-white"
                      }`}
                      style={{
                        background:
                          pathname === item.href
                            ? `linear-gradient(135deg, ${item.color}, ${item.color}dd)`
                            : "rgba(255,255,255,0.6)",
                        boxShadow:
                          pathname === item.href
                            ? `0 15px 35px ${item.color}40`
                            : "0 5px 15px rgba(0,0,0,0.1)",
                      }}
                      whileHover={{
                        scale: 1.05,
                        y: -3,
                        boxShadow: `0 20px 40px ${item.color}50`,
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {pathname !== item.href && (
                        <motion.div
                          className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                        />
                      )}

                      <motion.div
                        className="relative z-10 text-xl"
                        style={{
                          filter:
                            pathname === item.href
                              ? `drop-shadow(0 0 10px ${item.color}80)`
                              : "none",
                        }}
                      >
                        {item.icon}
                      </motion.div>

                      <motion.span
                        className="relative z-10 text-sm font-black tracking-wide"
                        whileHover={{ x: 2 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.name}
                      </motion.span>

                      {pathname === item.href && (
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 h-1 bg-white/40 rounded-t-full"
                          layoutId="activeTab"
                          transition={{
                            type: "spring",
                            bounce: 0.3,
                            duration: 0.8,
                          }}
                        />
                      )}
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div className="md:hidden" whileTap={{ scale: 0.9 }}>
              <motion.button
                onClick={toggleMobileMenu}
                className={`relative rounded-2xl bg-gradient-to-r from-[#3562f4] to-[#9435f4] flex items-center justify-center text-white shadow-2xl transition-all duration-500 ${
                  scrolled ? "w-12 h-12" : "w-14 h-14"
                }`}
                whileHover={{
                  scale: 1.15,
                  boxShadow: "0 15px 35px rgba(53, 98, 244, 0.5)",
                }}
                animate={{
                  rotate: mobileMenuOpen ? 180 : 0,
                }}
                transition={{
                  rotate: { duration: 0.5 },
                }}
              >
                <AnimatePresence mode="wait">
                  {mobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ opacity: 0, rotate: -180, scale: 0 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 180, scale: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <FaTimes size={scrolled ? 18 : 20} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ opacity: 0, rotate: 180, scale: 0 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: -180, scale: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <FaBars size={scrolled ? 18 : 20} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="md:hidden bg-white/95 backdrop-blur-3xl border-t-2 border-[#3562f4]/30 shadow-2xl relative overflow-hidden"
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-[#3562f4]/5 to-[#9435f4]/5" />
                {Array.from({ length: 2 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full opacity-10"
                    style={{
                      backgroundColor: i % 2 === 0 ? "#3562f4" : "#9435f4",
                      top: `${30 + i * 40}%`,
                      left: `${20 + i * 60}%`,
                    }}
                    animate={{
                      y: [0, -15, 0],
                      opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 2,
                    }}
                  />
                ))}
              </div>

              <div className="px-6 pt-6 pb-8 space-y-4 relative z-10">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -30, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Link href={item.href}>
                      <motion.div
                        onClick={toggleMobileMenu}
                        className={`flex items-center gap-4 px-6 py-5 rounded-3xl font-bold transition-all duration-500 relative overflow-hidden ${
                          pathname === item.href
                            ? "text-white shadow-2xl"
                            : "text-[#1B1B1F]/80"
                        }`}
                        style={{
                          background:
                            pathname === item.href
                              ? `linear-gradient(135deg, ${item.color}, ${item.color}dd)`
                              : "rgba(255,255,255,0.7)",
                          boxShadow:
                            pathname === item.href
                              ? `0 15px 35px ${item.color}40`
                              : "0 5px 15px rgba(0,0,0,0.1)",
                        }}
                        whileHover={{
                          scale: 1.03,
                          x: 8,
                          boxShadow: `0 20px 40px ${item.color}50`,
                        }}
                        whileTap={{ scale: 0.97 }}
                      >
                        {pathname !== item.href && (
                          <motion.div
                            className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0`}
                            whileHover={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                          />
                        )}

                        <motion.div
                          className="text-2xl relative z-10"
                          style={{
                            color:
                              pathname === item.href ? "white" : item.color,
                            filter:
                              pathname === item.href
                                ? `drop-shadow(0 0 8px ${item.color}80)`
                                : "none",
                          }}
                        >
                          {item.icon}
                        </motion.div>

                        <motion.span
                          className="text-lg relative z-10 font-black"
                          whileHover={{ x: 3 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.name}
                        </motion.span>

                        {pathname === item.href && (
                          <motion.div className="ml-auto w-3 h-3 bg-white/80 rounded-full relative z-10" />
                        )}
                      </motion.div>
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  className="pt-6 border-t-2 border-[#3562f4]/20 mt-6"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <Link href="/contact">
                    <motion.div
                      className="flex items-center justify-center gap-4 px-8 py-5 bg-gradient-to-r from-[#3562f4] via-[#9435f4] to-[#67C6E3] text-white rounded-3xl font-black shadow-2xl relative overflow-hidden"
                      whileHover={{
                        scale: 1.03,
                        boxShadow: "0 20px 40px rgba(53, 98, 244, 0.5)",
                      }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <FaRocket className="text-xl" />
                      <span className="text-lg">
                        {language === "en"
                          ? "Start Your Project"
                          : "ابدأ مشروعك"}
                      </span>
                    </motion.div>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <motion.div
        className={`transition-all duration-700 ${scrolled ? "h-16" : "h-20"}`}
        initial={{ height: 0 }}
        animate={{ height: scrolled ? "4rem" : "5rem" }}
        transition={{ duration: 0.7 }}
      />
    </>
  );
};

export default Navbar;
